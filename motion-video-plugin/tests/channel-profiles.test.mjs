import test from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";

// Each concern has one owner: formats own structure, hook, ending and duration; channel profiles own voice,
// limits and upload copy. These tests keep a profile from growing rules that belong to a format.

const plugin = (file) => new URL(`../${file}`, import.meta.url);
const text = (file) => readFile(plugin(file), "utf8");
const headings = (md) => [...md.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim());
const FORMATS_DIR = "skills/motion-scriptwriting/references/formats";

const { channels } = JSON.parse(await text("style-library/channel-defaults.json"));
const formats = (await readdir(plugin(FORMATS_DIR))).filter((f) => f.endsWith(".md")).map((f) => f.replace(/\.md$/, "")).sort();

const FORMAT_OWNED = /^(struktur|hook|penutup|durasi|ending|structure)\b/i;
const PROFILE_SECTIONS = ["Format", "Suara", "Wajib", "Dilarang", "Teks upload", "Contoh"];
const SUMMARY_ROWS = ["Kapan", "Durasi", "Hook", "Penutup", "Tokoh rekaan"];

test("the known formats ship, and every format is listed in the scriptwriting skill", async () => {
  for (const f of ["cerita", "kamu", "kisah-sejarah", "series-gantung", "series-tahap"]) assert.ok(formats.includes(f), `missing ${f}`);
  const skill = await text("skills/motion-scriptwriting/SKILL.md");
  for (const f of formats) assert.ok(skill.includes(`| \`${f}\` |`), `${f} is not in the format table`);
});

for (const format of formats) {
  test(`format ${format}: opens with the shared summary`, async () => {
    const md = await text(`${FORMATS_DIR}/${format}.md`);
    assert.ok(headings(md).includes("Ringkasan"), "missing ## Ringkasan");
    const summary = md.slice(md.indexOf("## Ringkasan"), md.indexOf("\n## ", md.indexOf("## Ringkasan") + 1));
    for (const row of SUMMARY_ROWS) assert.match(summary, new RegExp(`\\*\\*${row}\\*\\*`), `summary has no ${row}`);
  });
}

test("the base profile owns no format rules", async () => {
  for (const h of headings(await text("channel-profiles/_base.md"))) assert.doesNotMatch(h, FORMAT_OWNED, `_base.md: ## ${h}`);
});

for (const [slug, channel] of Object.entries(channels)) {
  test(`${slug}: formats exist and the default is allowed`, () => {
    const { default: def, allowed } = channel.formats ?? {};
    assert.ok(Array.isArray(allowed) && allowed.length > 0, "formats.allowed is missing");
    assert.ok(allowed.includes(def), `formats.default ${def} is not in formats.allowed`);
    for (const f of allowed) assert.ok(formats.includes(f), `no format file for ${f}`);
  });

  test(`${slug}: badge text is set`, () => {
    assert.match(channel.cover?.badge ?? "", /^[A-Z0-9 ·-]{3,30}$/, "cover.badge must be short capitals");
  });

  test(`${slug}: profile has the identity sections and nothing a format owns`, async () => {
    assert.equal(channel.narration, `channel-profiles/${slug}.md`);
    const found = headings(await text(channel.narration));
    for (const section of PROFILE_SECTIONS) assert.ok(found.includes(section), `missing ## ${section}`);
    for (const h of found) assert.doesNotMatch(h, FORMAT_OWNED, `## ${h} belongs in a format file`);
  });
}
