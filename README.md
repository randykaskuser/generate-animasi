# The Architales & Negeri Dongeng

Produksi video animasi dua channel, The Architales (arsitektur dan rekayasa) dan Negeri Dongeng (kisah hidup), berbasis kode (Remotion, React, Dual-Engine TTS ElevenLabs/OmniRoute + Edge-TTS), format vertikal 9:16. Sistem produksinya sama dengan repo Animation Video: enam gate persetujuan, style library modular, `motion-kit`, dan skill `motion-*`.

## Struktur

```text
diaz/
├── CLAUDE.md / AGENTS.md          # Aturan kerja agen (AGENTS.md -> CLAUDE.md)
├── feature_list.json              # Checkpoint lintas PC (active_context) + tracker fitur
├── init.sh                        # Gerbang verifikasi
├── .claude/skills/                # Skill motion-*, remotion-*, harness-creator
├── motion-video-plugin/
│   ├── skills/                    # Sumber skill motion-* (disalin ke .claude/skills/)
│   ├── style-library/             # Preset, token, archetype, channel-defaults.json
│   ├── motion-kit/                # Komponen bersama: CoverBadge, NarrationCaptions, cinema/, pov/ (3D)
│   ├── channel-profiles/          # _base.md + the-architales.md + negeri-dongeng.md
│   ├── templates/                 # Template artefak .motion/
│   └── scripts/, tests/           # TTS, gate kamera, validasi
├── references/channel-profiles/   # Data ukur channel referensi (TimeForge, Dedaun Sore)
└── output/<channel>/              # the-architales, negeri-dongeng: satu project per video, _legacy/ (video lama), README status unggah
```

## Mulai

```bash
./init.sh
```

Video baru: minta agen membuat video (skill `motion-director` → `motion-new-video`). Project dibuat di `output/<channel>/<slug>/` dan melewati Gate 1–6. Di Gate 1 agen merekomendasikan panggung `stage-2d` atau `pov-3d`. Tampilan channel disalin dari Akal dan Otak; pilihan akhir di tanganmu.

Per project:

```bash
cd output/<channel>/<slug>
npm i
npx remotion studio
npx remotion render <CompositionId> out/<slug>.mp4
```
