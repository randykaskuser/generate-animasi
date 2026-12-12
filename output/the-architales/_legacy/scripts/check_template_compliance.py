"""Pre-build template compliance checker for Dedaun & TimeForge Remotion compositions.

Usage:
  python scripts/check_template_compliance.py src/<Composition>.tsx [more files...]
"""
import re
import sys


def audit_file(path: str) -> list[str]:
    with open(path, encoding="utf-8") as f:
        src = f.read()

    issues: list[str] = []

    has_bgm = any(
        tok in src
        for tok in (
            "BackgroundBgm",
            "DedaunSceneShell",
            "TimeForgeSceneShell",
            "bgm_dedaun_hangat",
            "bgm_timeforge_epik",
        )
    )
    if not has_bgm:
        issues.append("MISSING BGM: Must include <BackgroundBgm>, <DedaunSceneShell>, or <TimeForgeSceneShell>.")

    has_sfx = any(
        tok in src
        for tok in (
            "VehicleSfxCue",
            "SceneSfxCue",
            "<Sequence",
        )
    )
    if not has_sfx:
        issues.append("MISSING SFX: Include contextual <VehicleSfxCue> / <SceneSfxCue> inside <Sequence>.")

    has_header = ("CoverBadge" in src or "DedaunSceneShell" in src or "TimeForgeSceneShell" in src) and (
        "Watermark" in src or "DedaunSceneShell" in src or "TimeForgeSceneShell" in src
    )
    if not has_header:
        issues.append("MISSING HEADER: Must mount CoverBadge and Watermark.")

    for m in re.finditer(r"<Stickman[^>]*\bscale=\{?([0-9.]+)\}?", src):
        if float(m.group(1)) >= 0.5:
            issues.append(f"PROPORTION VIOLATION: Stickman scale={m.group(1)} >= 0.5 creates giant figures.")

    for i, line in enumerate(src.splitlines(), 1):
        m = re.search(r'<rect[^>]*width="(\d+)"[^>]*height="(\d+)"[^>]*rx="2\d"', line)
        if m:
            w, h = int(m.group(1)), int(m.group(2))
            if w >= 600 and h >= 240 and w not in (940, 970, 980):
                issues.append(f"ANTI-POWERPOINT WARNING (L{i}): Large rounded presentation card ({w}x{h}) inside scene.")

    return issues


def main() -> int:
    targets = sys.argv[1:]
    if not targets:
        print("Usage: python scripts/check_template_compliance.py src/<File>.tsx ...")
        return 1

    failed = False
    for path in targets:
        issues = audit_file(path)
        if issues:
            failed = True
            print(f"[FAIL] {path}")
            for item in issues:
                print(f"  - {item}")
        else:
            print(f"[PASS] {path}")

    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
