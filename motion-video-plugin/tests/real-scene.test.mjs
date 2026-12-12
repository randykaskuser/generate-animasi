import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { checkRealScene } from "../scripts/check-real-scene.mjs";

const { channels } = JSON.parse(await readFile(new URL("../style-library/channel-defaults.json", import.meta.url), "utf8"));
// The rule as shipped on Akal dan Otak. No current channel sets realScene, so the gate is checked on this fixture.
const rule = { rule: "Uji adegan nyata wajib ditulis di script.md. Topik pengandaian memakai format kamu.", imaginedFormats: ["kamu"] };

const script = (variant, section) => `# Script\n\n- **Variant:** ${variant}\n\n## 3. Narasi\n\nTeks.\n\n${section}\n## 4. Tabel\n`;
const realSection = `## Uji Adegan Nyata

- **Jenis topik:** nyata
- **Tindakan:** Dia mematikan AC sebelum sampai rumah. Pernah lihat orang beneran begini? **ya**: pengendara mobil saat macet panjang.
`;

test("a channel without the rule passes without a check", () => {
  assert.equal(channels["sejarah-nusantara"].realScene, undefined);
  assert.deepEqual(checkRealScene("anything", channels["sejarah-nusantara"].realScene), []);
});

test("a real scene in cerita passes", () => {
  assert.deepEqual(checkRealScene(script("Cerita (7 beat)", realSection), rule), []);
});

test("the section is required", () => {
  assert.match(checkRealScene(script("Cerita", ""), rule)[0], /Missing section/);
});

test("lubang-tembus-bumi (2 Dec 2026) fails: a what-if told as cerita with an invented action", () => {
  const section = `## Uji Adegan Nyata

- **Jenis topik:** pengandaian
- **Tindakan:** Mas Bayu lompat ke lubang tembus Bumi, bekalnya cuma satu gorengan. Pernah lihat orang beneran begini? **tidak**
`;
  const errors = checkRealScene(script("Cerita (7 beat: Hook, Konteks)", section), rule);
  assert.equal(errors.length, 2);
  assert.match(errors[0], /pengandaian must use kamu/);
  assert.match(errors[1], /Invented action/);
});

test("a what-if in kamu with an ordinary moment passes", () => {
  const section = `## Uji Adegan Nyata

- **Jenis topik:** pengandaian
- **Tindakan:** Hape lepas dari tangan. Pernah lihat orang beneran begini? **ya**: hape jatuh waktu main di kasur.
`;
  assert.deepEqual(checkRealScene(script("Kamu (pengandaian)", section), rule), []);
});

test("a missing kind, a missing answer and a bare ya are refused", () => {
  const section = `## Uji Adegan Nyata

- **Tindakan:** Dia melotot ke lampu.
- **Tindakan:** Dia bersin. **ya**
`;
  const errors = checkRealScene(script("Cerita", section), rule);
  assert.equal(errors.length, 3);
  assert.match(errors[0], /Jenis topik/);
  assert.match(errors[1], /\*\*ya\*\* or \*\*tidak\*\*/);
  assert.match(errors[2], /name where real people/);
});

test("the CLI runs when called through a symlink, and skips a channel without the rule", async () => {
  const { execFileSync } = await import("node:child_process");
  const { mkdtempSync, mkdirSync, writeFileSync, symlinkSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const path = await import("node:path");
  const root = mkdtempSync(path.join(tmpdir(), "real-scene-"));
  symlinkSync((await import("node:url")).fileURLToPath(new URL("..", import.meta.url)), path.join(root, "motion-video-plugin"));
  mkdirSync(path.join(root, "output/sejarah-nusantara/x/.motion"), { recursive: true });
  writeFileSync(path.join(root, "output/sejarah-nusantara/x/.motion/script.md"), script("Cerita", ""));
  const run = (project) => execFileSync("node", ["motion-video-plugin/scripts/check-real-scene.mjs", project], { cwd: root, encoding: "utf8" });
  const out = JSON.parse(run("output/sejarah-nusantara/x"));
  assert.deepEqual(out, { channel: "sejarah-nusantara", checked: false, pass: true, errors: [] });
  mkdirSync(path.join(root, "output/no-such-channel/x"), { recursive: true });
  assert.throws(() => execFileSync("node", ["motion-video-plugin/scripts/check-real-scene.mjs", "output/no-such-channel/x"], { cwd: root, encoding: "utf8", stdio: "pipe" }), (e) => e.status === 2 && /Unknown channel/.test(e.stderr));
});

test("extra words after the kind are allowed", () => {
  const section = realSection.replace("**Jenis topik:** nyata", "**Jenis topik:** nyata (kebiasaan di jalan)");
  assert.deepEqual(checkRealScene(script("Cerita", section), rule), []);
});

test("reviewer cases: variant spellings, numbered heading, tidak inside the action, a what-if labelled nyata", () => {
  const kamuSection = `## 6. Uji Adegan Nyata\n\n- **Jenis topik:** pengandaian\n- **Tindakan:** Hape **tidak** sempat ditangkap. Pernah lihat orang beneran begini? **ya**: hape jatuh waktu rebahan.\n`;
  for (const v of ["`kamu`", "**Kamu**", "Pengandaian (kamu)", "Format kamu"]) {
    assert.deepEqual(checkRealScene(script(v, kamuSection), rule), [], v);
  }
  const lying = `# S\n\n- **Variant:** Cerita\n\n## 3. Narasi\n\nGimana kalau Bumi berlubang?\n\n${realSection}`;
  assert.match(checkRealScene(lying, rule)[0], /Jenis topik is pengandaian/);
  const template = realSection.replace("**Jenis topik:** nyata", "**Jenis topik:** nyata | pengandaian");
  assert.match(checkRealScene(script("Cerita", template), rule)[0], /exactly one/);
});
