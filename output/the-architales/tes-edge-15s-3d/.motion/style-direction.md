# Style Direction: Biarkan Waktu Menang

## 1. Selected Preset & Traits
- **Base preset ID:** `faceless-2d-cutout` (channel default, `channel-defaults.json`).
- **Traits:** `editorial-illustration`, `layered-2d`, texture `storybook-paper` (new default, approved 8 Dec 2026), `rounded-caption`, `midday-to-night-to-gold`, `cutout-puppet`.
- **Components:** depth stage (`src/components/DepthStage.tsx`, one perspective camera per set, k planes, parallax, dolly, dolly zoom, land bloom), storybook texture (`src/components/Texture.tsx`), cinema grade and light beats (`src/components/Cinema.tsx`), cover badge (`src/components/CoverBadge.tsx`), captions copied from the ADO template. Copied from the pilot `langganan-terima-kasih`; nothing in the template project was edited.
- **Tokens:** `.motion/style-tokens.json` (channel overrides + `projectExtensions` for every set colour). Scenes read colours only through `src/theme.ts` (`T.c.<key>`).

## 2. Source Visual Ideas (contact sheets 01–24) and How This Video Differs

| # | Source visual idea | Here instead |
|---|---|---|
| 1 | Low-poly 3D game look (PS2 style), realistic 3D crowds | Flat 2D faceless cutout figures on paper-textured depth planes |
| 2 | Pixel-font typed title "WHAT IF YOU COULD STOP TIME?" and pixel end card | Channel cover badge + rounded Nunito cover title; end question in the caption font over the dawn |
| 3 | "WINS 0 → 3100" counter HUD in the corner through the whole reel | No counter. Day / week / year notes appear only where the narration counts (HARI 1–3, TAHUN 1–10, MINGGU 1–4) |
| 4 | First-person raised hand stopping time | The freeze ring: KAMU snaps, a pale-blue ring spreads, the world turns frost-blue while he keeps his colour (side view). The narrated "angkat tangan" at the hospital is shown from the side |
| 5 | Low-angle shot under a skyscraper falling toward camera; debris storm; overhead crowd running out of the tower with a day-grid panel | Side view of a street; the tower tips to the right in the background, hangs frozen with glass shards, falls behind the shops into a dust cloud |
| 6 | Couple carried in an elevator-like shaft; office stairwell with EXIT sign | A cutaway fire stair with floor numbers 60→54 painted on the wall, KAMU carrying one worker per flight, a sticky note for the day |
| 7 | Bowling "WOBBLY PIN" neon sign and lane POV | Side view of one lane end; pins on the right, colleagues lift KAMU |
| 8 | Arena with red car on a podium, "WINNER! NEW CAR!" | Court side view, small car with a bow, "MOBIL BARU" banner over the stands, "NAMAMU!" chip |
| 9 | Roulette POV on a red-number layout | Flat felt table, the wheel as an ellipse, a chip stack that grows on 17 |
| 10 | Dark trophy shelf close-up | Home at night: three shelves of cups glinting one by one, KAMU turns away |
| 11 | Red/white striped ring-toss booth, giant brown bear | Blue/yellow striped "LEMPAR GELANG" stall, bear on the counter, she wears the channel's orange hijab |
| 12 | Hospital room with balloons and stacked books by the bed; bald doctor close-up | Clinic room with a wall calendar filling red on "setahun", a dolly zoom on the bed; no books by the bed: KAMU comes back with one folder of notes that falls as loose sheets |
| 13 | A library with arched windows and a red carpet, then a lab of computer monitors where he types | One set: plain shelves with a rectangular window, a reading table where he sits on the floor-side bench with growing stacks, a lab bench with a microscope and flasks, TAHUN 1→10 |
| 16 | TV in a bar showing "MIRACLE ON 5TH" news | A newspaper board at a warung: front page KEAJAIBAN! |
| 17 | Wedding ceremony in a church aisle with the bear at the altar | A wedding photo popping on the living-room wall (couple + bear) |
| 14 | Hand-holding close-ups over the blanket | Hands shown at mid shot; her frozen figure turns frost-blue while his stays warm |
| 15 | Closing image: a wall clock in the dark, then a black end card | Pull back to the window as dawn breaks, land with a bloom on "menang", silent question over the dawn |

## 3. Character & Environment Grammar
- **Cast (all faceless, plain round heads, emotion by pose only):** KAMU (blue jacket, gold collar, dark hair cap), ISTRI / PEREMPUAN ITU (orange hijab, cream top, plum skirt), DOKTER (white coat), crowd figures in five shirt colours. Name tags (`KAMU`, `PEREMPUAN ITU`, `ISTRI`, `DOKTER`) float in world space from first appearance.
- **Freeze grammar:** frozen = frost filter on every plane except KAMU's, a cold mood, frost-blue tint on people; birds, ferris wheel, lanterns, IV drip and heart-monitor line stop. A pale ring from KAMU marks every stop; the same ring runs backward when time runs again.
- **Realism check:** every action besides stopping time is everyday (evacuation stairs, bowling with colleagues, half-court shot at a game, roulette, ring toss at a night fair, sofa at home, clinic consult, library, bedside).

## 4. Depth Stacks per Set (k scale: 1 = actors, bigger = farther)

| Set | Planes far → near (k) | Light sources | Ambient life | Lower third |
|---|---|---|---|---|
| City | sky 9 · skyline 3 · tower 2.2 · shops + warung TV 1.25 · sidewalk, road, people 1 · lamp posts, bushes, grass 0.62 | sun, street lamp, TV glow | clouds drift, birds, pigeons, blinking windows (all stop when frozen) | road + bushes + grass tufts |
| Stairs | frozen city 1.8 · stair wall with window slots 1.12 · flights and people 1 · rail posts 0.66 | daylight slots | KAMU's step bob | next flights below |
| Hall | neon wall + stands + banner 2.6 · scoreboard, drapes, chandelier 1.3 · lane / court / table 1 · ball return, courtside seats, bar stools 0.6 | neon strips, chandelier, court light | neon flicker, cheering heads, dust motes | floor + seats |
| Home | street through the window 3 · wall, trophy shelf, wedding photo 1.15 · sofa, people, rug 1 · coffee table, floor lamp, plant 0.62 | window (day rays / night moon), floor lamp | twinkling windows, plant sway | coffee table, plant |
| Fair | sky 9 · ferris wheel and far stalls 3 · lantern strings and stall row 1.4 · ring-toss stall, bench, people 1 · lantern posts, grass 0.62 | lanterns, stall bulbs | ferris wheel turns, lanterns sway and flicker, motes | ground, grass tufts |
| Hospital | city through the window 3.2 · wall, door, calendar, monitor, curtain 1.15 · bed and people 1 · IV pole, bedside table with flowers 0.64 | window (day / night / dawn), bedside lamp, monitor | monitor line, IV drip, nurse in the corridor, flowers wilt in the frozen weeks | bedside table, floor |
| Library | far shelves 2.6 · shelf wall with tall window 1.2 · table, lab bench, stacks 1 · book piles 0.6 | window rays, reading lamp | motes | book piles |

## 5. Texture (storybook paper, kit `Texture.tsx`)
- **Textured:** walls `plaster` (+`slab`), shop fronts and skyline `plaster`, road and sidewalk `stone`/`patches`, stair steps `stone`, wood floors, shelves, counters `wood`/`woodV`, awnings, curtains, sofa, rug, blanket `fabric`, fair ground `sand`/`patches`, bushes `Foliage`, foreground grass `GrassTuft`. At least 6 surfaces per set.
- **Untextured:** captions, cover badge, chips, name tags, the end question, every character.

## 6. Type & Text
- Captions: Nunito 900, 60 px, 1–2 words, centre y = 1344 (template placement).
- Cover: badge `AKAL DAN OTAK`, title "Gimana Kalau Kamu Bisa Hentikan Waktu?" (84 px) from frame 0, badge docks top-left at frame 72.
- On-screen words written fresh: HARI 1–3, 60 LANTAI, BUAT MEREKA: 1 DETIK, 400 ORANG SELAMAT, KEAJAIBAN!, STRIKE!, MOBIL BARU, NAMAMU!, $ 3.000.000, UMUR 26 · BELUM PERNAH KALAH, LEMPAR GELANG, GELANG TERAKHIR, UMUR 34, ± 1 TAHUN, MUNGKIN KURANG, TAHUN 1–10, 10 TAHUN BAGIMU / 0 DETIK BAGINYA, MINGGU 1–4, MELESET.

## 7. Sign-Off
- **Status:** APPROVED with channel defaults (overnight batch, Randy asleep).
- **Date:** 2026-12-09
