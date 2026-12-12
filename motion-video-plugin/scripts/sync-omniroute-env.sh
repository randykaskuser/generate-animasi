#!/usr/bin/env bash
# Sync OMNIROUTE_* into the repo's .env.local from the source of truth on CT 107.
# Idempotent — run after any pool rotation / key rename / Cloudflare URL change.
# Preserves any non-OMNIROUTE_* lines already in .env.local.
#
# Usage from any platform with SSH + Tailscale:
#   ./scripts/sync-omniroute-env.sh            # writes to <repo-root>/.env.local
#
# Env overrides:
#   OMNIROUTE_PVE_HOST=root@100.124.253.25     # default PVE host
#   OMNIROUTE_CT=107                           # default container id
#   OMNIROUTE_BASE_URL_OVERRIDE=https://...    # default = Cloudflare public URL
#   OMNIROUTE_API_KEY_NAME="Automation Video"  # which api_keys row to pull
#
# On Windows: run via Git Bash (bundled with Git for Windows) or WSL.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# Target .env.local lives at the repo root. motion-video-plugin is nested inside Animation Video,
# so walk up until we find a sibling .env.example OR hit git root.
TARGET_DIR=""
cur="$SCRIPT_DIR"
for _ in 1 2 3 4; do
  cur="$(dirname "$cur")"
  if [ -f "$cur/.env.example" ] || [ -f "$cur/.env.local" ]; then
    TARGET_DIR="$cur"
    break
  fi
done
if [ -z "$TARGET_DIR" ]; then
  # Fallback: git rev-parse gives repo root (works for both standalone + nested layouts).
  TARGET_DIR="$(git -C "$SCRIPT_DIR" rev-parse --show-toplevel 2>/dev/null || echo "$SCRIPT_DIR")"
fi
TARGET="$TARGET_DIR/.env.local"

PVE="${OMNIROUTE_PVE_HOST:-root@100.124.253.25}"
CT="${OMNIROUTE_CT:-107}"
BASE_URL="${OMNIROUTE_BASE_URL_OVERRIDE:-https://omniroute.lapakai.my.id}"
KEY_NAME="${OMNIROUTE_API_KEY_NAME:-Automation Video}"

echo "==> Fetching from $PVE / CT $CT"
echo "    key name: $KEY_NAME"
echo "    base URL: $BASE_URL"

# Pull API key (decrypted) + superprodi UUIDs in one SSH roundtrip.
# Inline the key name as a Node arg (process.argv[1]) so no remote-env dance is needed.
RAW=$(ssh -o BatchMode=yes "$PVE" "pct exec $CT -- node -e \"
const {openDb, decrypt} = require('/root/lib');
const db = openDb();
const keyRow = db.prepare('SELECT key FROM api_keys WHERE name = ?').get(process.argv[1]);
if (!keyRow) { console.error('NO_KEY'); process.exit(1); }
const ids = db.prepare(\\\"SELECT id FROM provider_connections WHERE name LIKE 'superprodi%' AND is_active=1 ORDER BY CAST(SUBSTR(name, 11) AS INTEGER)\\\").all().map(r => r.id);
console.log(decrypt(keyRow.key));
console.log(ids.join(','));
db.close();
\" '$KEY_NAME'")

API_KEY=$(echo "$RAW" | sed -n '1p')
IDS=$(echo "$RAW" | sed -n '2p')
ID_COUNT=$(echo "$IDS" | tr ',' '\n' | grep -c . || true)

if [ -z "$API_KEY" ] || [ -z "$IDS" ]; then
  echo "ERROR: empty payload from PVE (api_key or ids missing)" >&2
  exit 2
fi

echo "    pulled: api_key (${#API_KEY} chars), $ID_COUNT connection IDs"

# Preserve existing non-OMNIROUTE lines.
PRESERVED=""
if [ -f "$TARGET" ]; then
  PRESERVED=$(grep -Ev '^OMNIROUTE_(BASE_URL|API_KEY|CONNECTION_IDS)=|^# OmniRoute' "$TARGET" | sed '/^$/N;/^\n$/D' || true)
fi

STAMP="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
{
  echo "# OmniRoute (synced by scripts/sync-omniroute-env.sh on $STAMP)"
  echo "OMNIROUTE_BASE_URL=$BASE_URL"
  echo "OMNIROUTE_API_KEY=$API_KEY"
  echo "OMNIROUTE_CONNECTION_IDS=$IDS"
  if [ -n "$PRESERVED" ]; then
    echo ""
    printf '%s\n' "$PRESERVED"
  fi
} > "$TARGET.tmp"
mv "$TARGET.tmp" "$TARGET"
chmod 600 "$TARGET"

echo "==> wrote $TARGET"
echo "    OMNIROUTE_BASE_URL       = $BASE_URL"
echo "    OMNIROUTE_API_KEY        = ${API_KEY:0:8}... (${#API_KEY} chars)"
echo "    OMNIROUTE_CONNECTION_IDS = $ID_COUNT ids"
if [ -n "$PRESERVED" ]; then
  echo "    (preserved $(printf '%s\n' "$PRESERVED" | grep -c . || true) non-OMNIROUTE line(s))"
fi
