# Reusable Remotion Motion Kit (`MotionKit.tsx`)

Library komponen dan hook gerakan kamera & objek yang 100% frame-driven untuk semua project Remotion di workspace ini. Terhubung langsung dengan preset pada `motion-video-plugin/style-library/motion-catalog.json`.

## 1. Camera Movement Presets (`<CameraRig>`)

| Preset ID | Perilaku | Rekomendasi Penggunaan |
|---|---|---|
| `static-locked` | Kamera terkunci `1.0x` | Tabel perbandingan, diagram alur, UI |
| `slow-push-in` | Zoom-in perlahan `1.0x -> 1.14x` + pan vertikal | Dokumenter, narasi edukasi, kartu fakta |
| `focus-dive` | Kamera menukik dari permukaan ke bawah tanah (`1.0x -> 1.32x`) | Cutaway lapisan tanah, detail mikro (isi gudang mesiu, fondasi benteng) |
| `parallax-2-5d` | Pergeseran multi-layer 2.5D dengan kecepatan berbeda | Lanskap luas, perjalanan lintas bidang |
| `seismic-handheld` | Push-in disertai getaran kamera osilasi halus | Adegan guncangan, tembakan meriam, klimaks |

```tsx
import { CameraRig, ParallaxLayer, MotionItem, usePuppetMotion, PulseRippleSVG } from "../components/MotionKit";

<CameraRig preset="focus-dive" intensity={1}>
  <ParallaxLayer depth="background">...</ParallaxLayer>
  <ParallaxLayer depth="midground">...</ParallaxLayer>
  <ParallaxLayer depth="foreground">...</ParallaxLayer>
</CameraRig>
```

## Koreografi Kamera (`Camera.tsx`)

Dipakai untuk `cameraKeys` di `production-spec.json`, karena tiap scene punya gerak sendiri. Salin ke `src/components/` bersama `cinema/keyCurve.ts`, lalu baca key dari spec. Dua gerak berurutan yang searah tidak berhenti di key tengahnya; tambahkan key tahan (nilai sama beberapa frame kemudian) kalau kamera harus berhenti di sana.

```tsx
import { ease, Layer } from "../components/Camera";

const { cameraKeys } = spec.scenes.find((scene) => scene.id === "Scene04_Tekanan");
const focus = ease(frame, [150, 182], [0, 1]);

<Layer keys={cameraKeys} depth={0.25} blur={7}>...</Layer>
<Layer keys={cameraKeys} blur={focus * 8}>...</Layer>
```

**Meneruskan kamera melewati fade:** tulis gerak yang sama di kedua scene supaya tidak muncul bayangan ganda. `at` di scene berikutnya = `at` di scene sebelumnya − (durasi scene sebelumnya − durasi overlap), jadi key awalnya boleh negatif, misalnya `{ at: -18, ... }`. Karena kecepatan di sebuah key sekarang bergantung pada key tetangganya, tulis juga key sebelum dan sesudahnya sama di kedua scene (atau beri key tahan di key bersama), supaya kedua scene bergerak persis sama selama fade.

**`creep`:** zoom yang bertambah sendiri per frame, nilai bawaan `0`. Isi hanya untuk scene tanpa fade yang menyambung dan tanpa elemen di tepi frame, misalnya `creep={0.0005}`, karena di scene 300 frame nilai itu menambah zoom 15%.

## Cinema: kamera dan cahaya sinematik (`cinema/Cinema.tsx`)

Pengganti `Layer` untuk channel dengan blok `cinema` di `channel-defaults.json`. Salin `Cinema.tsx` bersama `keyCurve.ts` (hitungan kurva key, dipakai `Cinema.tsx` dan `DepthStage.tsx`). Key kamera sama dengan `ShotKey`, ditambah:

| Field | Isi |
|---|---|
| `ease` | Kurva gerak yang berakhir di key ini: `glide` (bawaan, sama dengan Camera.tsx; dua `glide` berurutan yang searah tidak berhenti di key tengahnya), `snap` (punchline), `whip` (pindah antar-tokoh, ada motion blur searah gerak), `settle` (overshoot halus saat masuk ke reveal), `linear`, `cut` |
| `roll` | Dutch angle dalam derajat (maks 8). Zoom otomatis menutup sudut frame. |
| scene `drift` | Goyang kamera genggam, px (4 tenang, 8–10 gelisah) |
| scene `impacts` | Frame aksi fisik besar: guncangan pendek yang meluruh |

**Glide yang menyambung:** kalau dua gerak `glide` bertemu di satu key dan kamera terus ke arah yang sama, kamera melewati key itu tanpa berhenti. Kamera tetap berhenti di key kalau arahnya berbalik, nilainya ditahan, atau salah satu geraknya `snap`, `whip`, `settle`, `linear` atau `cut`. Supaya kamera berhenti di antara dua glide, tambahkan key tahan: key kedua dengan nilai yang sama beberapa frame kemudian. Kalau satu gerak ditulis di dua scene (lihat "Meneruskan kamera melewati fade"), tulis juga key tetangganya sama di kedua scene, supaya kurvanya sama.

Blur: `dof` px per satuan jarak dari `focus` (bawaan 1), plus motion blur arah gerak dari kecepatan kamera (SVG Gaussian x/y terpisah).

Cahaya per scene, `scene.lighting`:
- `mood`: `day`, `night`, `gold`, `tension`, `aha`, `cold`, `dream`, tiga mood redup untuk cerita sunyi (`malam` = malam berbulan dingin, `subuh` = cahaya pertama abu-biru, `senja` = sore berdebu), atau `[{ at, mood }]` untuk cross-fade (misalnya night → aha di kata sains → gold). Mood mengatur contrast, saturasi, split-tone bayangan/highlight, vignette dan grain.
- `lights`: glow (`screen`) atau pool (`soft-light`) di koordinat dunia, ikut kamera. `flicker` untuk lampu/TV, `on: [from, to]` untuk menyala.
- `rays`: god rays dari jendela/pintu/matahari, lengkap dengan debu melayang.
- `beats`: `flash` (exposure pop di reveal), `sweep` (pita cahaya menyapu frame), `pulse` (vignette menyempit, untuk tekanan).

```tsx
import { CineLayer, CineScene, FilmGrain } from "./components/Cinema";

// Root: tiap scene dibungkus sekali
<CineScene keys={scene.cameraKeys} lighting={scene.lighting} camera={{ drift: scene.drift, impacts: scene.impacts }}>
  <SceneComponent />
</CineScene>
<FilmGrain amount={0.045} />   // sekali, di atas scene, di bawah badge dan caption

// Scene: bidang paralaks
<CineLayer keys={keys} depth={0.7} drift={drift} dof={14}>...</CineLayer>
<CineLayer keys={keys} depth={1} drift={drift} impacts={impacts} dof={14}>...</CineLayer>
```

`check-camera-plan.mjs` memutar ulang key kamera dengan kurva kit (`scripts/camera-curve.mjs`, cermin `keyCurve.ts`) dan mengukur per frame: kecepatan pan gerak `glide`/`linear`, puncak gerak `snap`/`settle` (`maxAccentSpeed`), perubahan zoom per frame (`maxZoomPercentPerFrame`) dan lama kamera diam (`maxStillSeconds`; scene yang memang harus diam memberi `holdReason`). Key 2D di bawah `shots` dibaca per shot, dan untuk `pov-3d` shot 3D diputar ulang juga (geser gambar per frame, perubahan ukuran subjek). `check-render-motion.mjs <mp4> <project>` membaca hasil render: gagal kalau gambar beku 3 detik atau lebih, dan mendaftar frame yang meloncat di luar cut yang direncanakan. Untuk sinema ia juga memeriksa: tiap scene punya mood, minimal 3 sumber cahaya/rays, 2 light beat, 3 gerak ber-`ease` non-glide, roll ≤ 8, drift ≤ 10.

## Font bawaan (`fonts/Fonts.ts`, semua channel)

Dulu tidak ada file font di repo, jadi "Nunito" atau "Inter" digambar dengan font apa pun yang ada di mesin render. Sekarang font ikut kit: Nunito, Inter, JetBrains Mono dan Noto Naskh Arabic (variable font, lisensi OFL di `fonts/licenses/`). Daftarnya di `fonts/fonts.json`, bukan di kode.

```bash
node motion-video-plugin/scripts/sync-motion-kit.mjs output/<channel>/<project> fonts
npx remotion add @remotion/fonts   # versinya harus sama dengan remotion
```

```tsx
// Root.tsx, sekali di tingkat modul. Render menunggu sampai font siap.
import styleTokens from "../.motion/style-tokens.json";
import { loadTokenFonts } from "./components/fonts/Fonts";

loadTokenFonts({ ...styleTokens.tokens, ...styleTokens.projectExtensions });
```

Selalu sebut bagiannya (`fonts`, `transitions`). Tanpa nama bagian, skrip juga menyalin `cinema/` ke `src/components/cinema/`, padahal project lama menyimpan `Cinema.tsx` langsung di `src/components/`, jadi akan ada dua salinan.

Token `type.family.*` yang ada di `projectExtensions` ikut dibaca, karena keduanya digabung. `loadFont` menahan render sendiri (`delayRender`), tidak perlu `await`. `loadTokenFonts` memuat keluarga pertama dari tiap token `type.family.*`. Font yang tidak ada di `fonts.json` ditulis ke log sebagai peringatan dan jatuh ke font mesin. Menambah font: taruh file di `fonts/files/`, lisensinya di `fonts/licenses/`, lalu daftarkan di `fonts.json`. `tests/kit-fonts.test.mjs` gagal kalau ada token yang menyebut font yang belum didaftarkan.

## Transisi antar-scene (`transitions/Transitions.tsx`, semua channel)

Pengganti fade polos, di atas `<TransitionSeries>` dari `@remotion/transitions`. Semua digerakkan frame, tanpa CSS transition.

| Id | Perilaku | Pakai untuk |
|---|---|---|
| `whip` | Dua scene bergeser searah dengan motion blur searah gerak | Pindah tempat atau pindah tokoh |
| `iris` | Scene baru terbuka dari satu titik, dengan tepi bercahaya | Reveal, fokus ke satu benda |
| `match-zoom` | Kamera masuk ke titik yang sama di dua scene, berganti di sana, lalu mundur | Match cut pada benda yang sama |
| `<LightLeak>` | Cahaya hangat melintas di atas potongan (overlay) | Waktu berlalu, payoff |

```tsx
import { TransitionSeries } from "@remotion/transitions";
import { kitTransition, LightLeak, seriesFrames } from "./components/transitions/Transitions";

const cut = kitTransition("iris", tokens, { origin: [0.5, 0.42] });

<TransitionSeries>
  <TransitionSeries.Sequence durationInFrames={a}>...</TransitionSeries.Sequence>
  <TransitionSeries.Transition presentation={cut.presentation} timing={cut.timing} />
  <TransitionSeries.Sequence durationInFrames={b}>...</TransitionSeries.Sequence>
  <TransitionSeries.Overlay durationInFrames={45}><LightLeak tokens={tokens} /></TransitionSeries.Overlay>
  <TransitionSeries.Sequence durationInFrames={c}>...</TransitionSeries.Sequence>
</TransitionSeries>
```

Lama transisi dibaca dari token `motion.transition.overlapFrames`, easing `iris` dan `match-zoom` dari `motion.easing.steady`. Warna tepi iris dan cahaya luar light leak dari `color.accent.secondary`, inti light leak dari `color.status.warning`. `whip` memakai kurva `kinetic-whip` (0.16, 1, 0.3, 1) yang tertulis di file; token opsional `motion.easing.whip` menggantinya, tapi token itu belum ada di style library. Opsi `frames` mengganti lamanya untuk satu potongan.

**Hitungan durasi:** transisi memutar dua scene sekaligus, jadi total komposisi = jumlah scene − jumlah frame transisi (`seriesFrames([a, b, c], [cut.frames])`). Karena durasi scene dihitung dari audio, tambahkan frame transisi ke scene yang keluar supaya narasi tidak terpotong. Overlay (`LightLeak`) tidak memendekkan timeline. Jangan taruh overlay dan transisi berurutan tanpa scene di antaranya.

**Di 3D POV dan potongan antar-shot (`transitions/ShotCuts.tsx`):** video 3D adalah satu komposisi yang memotong antar-shot, jadi dua shot tidak bisa diputar bersamaan. `<ShotCuts>` memainkan transisi yang sama sebagai gerak layar di sekitar frame potong, setengah sebelum dan setengah sesudah: whip (gambar keluar lalu shot baru masuk dari sisi lain), iris (menutup ke satu titik lalu membuka), match-zoom (masuk ke titik lalu mundur), light-leak. Tidak ada frame yang ditambah atau dikurangi, jadi narasi dan sound tetap. File ini hanya butuh `remotion`.

```tsx
import spec from "../../.motion/production-spec.json";
import { ShotCuts, specShotCuts, type SpecShot } from "../components/transitions/ShotCuts";

const CUTS = specShotCuts(spec.scenes.flatMap((scene) => scene.shots as SpecShot[]), FPS);

<ShotCuts cuts={CUTS} frame={storyFrame} matte={background}>
  <PovFrame ... />
</ShotCuts>
```

Di spec: `shot.transition` = potongan keluar dari shot itu, misalnya `{ "type": "iris", "origin": [0.5, 0.45] }`. Caption, badge dan kartu tetap di luar `<ShotCuts>`. Tepi iris hanya muncul kalau ada token `color.accent.secondary` atau prop `rim`.

**Dari spec:** `scene.transition` adalah potongan KELUAR dari scene itu. Tulis `type` = id di `transitions/transitions.json`, lalu `specTransition(scene.transition, tokens)` membangunnya (`transition`, `overlay`, atau `null` untuk tipe lama seperti `cut`). `light-leak` tanpa `durationInFrames` berjalan 3x token overlap, berpusat di titik potong. `check-camera-plan.mjs` menolak `iris` atau `match-zoom` tanpa `origin` dan `whip` dengan `direction` yang tidak dikenal. Skill storyboard, production-planning dan remotion-bridge sudah memakainya. Contoh jadi: komposisi `KitShowcase` di `examples/style-preview`.

## Depth stage: paralaks dari kamera perspektif (`cinema/DepthStage.tsx`, semua channel, pilot)

Salin `Cinema.tsx`, `keyCurve.ts` dan `DepthStage.tsx` bersama ke `src/components/`. Satu kamera untuk N bidang art. Key = `CineKey` (`at` frame, `cx`/`cy`/`zoom` membingkai bidang fokus, `roll`, `ease`) + `lens` opsional:

| Gerak | Cara menulis key |
|---|---|
| Dolly fisik (push/pull) | ubah `zoom` saja. Bidang dekat membesar lebih cepat dari bidang jauh |
| Dolly zoom | `zoom` tetap, `lens` naik (mis. 1 → 2.4): subjek tetap, latar membesar. Butuh art jauh yang terlihat (bukaan pintu/jendela sungguhan) |
| Pull back / crane / land | helper `pullBack`, `crane`, `pushIn`, `dollyZoom`, `land` (sekitar 2 detik, jatuhkan di beat) + `<LandBloom at>` |

```tsx
import { DepthStage, DepthPlane, depthCameraAt, projectPoint, reproject, Birds, Motes, Sway, Flame } from "./components/DepthStage";

const cam = depthCameraAt(KEYS, frame, { drift: 3, impacts });
<DepthStage keys={KEYS} anchor={{ x: 800, y: 1000 }} cam={cam} dof={1.2}>
  <DepthPlane k={40}>langit</DepthPlane>          // jauh: bergeser 1/k dari gerak kamera
  <DepthPlane k={2.6}>kota, burung</DepthPlane>
  <DepthPlane k={1.2}>dinding berlubang (pintu/jendela)</DepthPlane>
  <DepthPlane k={1}>tokoh, benda</DepthPlane>     // bidang fokus = koordinat dunia biasa
  <DepthPlane k={0.62} blur={2.5}>tikar dekat, guci</DepthPlane>  // foreground, memudar saat kamera melewatinya
</DepthStage>
```

- `anchor`: titik tempat semua bidang sejajar seperti digambar. Set yang berbeda (mis. benteng dan kampung) pakai anchor sendiri per `DepthPlane`, supaya art jauh keduanya tidak bertumpuk.
- Label/sparkle di atas stage: `projectPoint(cam, x, y, k, anchor)` dengan `k` bidang subjeknya. Benda yang pindah bidang (piring dari rak dinding ke tangan): `reproject`.
- Hidup terus: `Birds`, `Motes`, `Sway` (pelepah, tirai, lampu gantung), `Flame`, `flicker`, `twinkle`.
- Isi 9:16: bidang foreground punya pita lantai dekat dan benda di bawah, jadi sepertiga bawah tidak kosong; jaga di luar zona kartu dan pita caption.
- Contoh 2D channel ini: `output/sejarah-nusantara/benteng-buton`.

## Tekstur buku cerita (`cinema/Texture.tsx`, semua channel, default)

Permukaan set diberi tekstur SVG yang deterministik: tidak bergantung frame (tidak "mendidih"), dan pola memakai satuan bidang tempat ia digambar, jadi ikut menempel di art saat kamera bergerak. Warna netral (tinta gelap dan krem, opasitas rendah), jadi bekerja di siang, senja, malam dan interior. Ukuran frame diambil dari `useVideoConfig`.

- Salin `Texture.tsx` ke `src/components/` di samping `DepthStage.tsx`. Bungkus stage sekali: `<TextureProvider on={texture} ink={theme.outline}>`. Composition memakai prop `texture` (default `true`); `{"texture": false}` memberi versi sebelum dari kode yang sama.
- `<TexOver shape={<rect .../>} layers={["plaster", "slab"]} />`: menggambar bentuk set, lalu lapisan teksturnya, paper tooth (`paper`, default 0.4) dan garis tangan: garis tepi kedua yang tipis, bergeser 1-3 unit, opasitas `line` (default 0.32). `overlay` hanya menggambar teksturnya, untuk art bersama yang tidak boleh diubah (mis. lantai dan counter dari scene asli).
- Lapisan: `plaster`, `stucco` (bata lumpur, dinding kota lama), `sand` (lantai tanah, gurun, jalan), `wood`/`woodV`, `bark`, `grass`/`grass2`, `patches`, `leaf`, `stone`, `fabric` (tikar, tirai, karpet, sofa), plus bayangan `ball` (bentuk bulat), `slab` (bidang datar), `under` (bayangan bawah).
- `<Foliage cx cy r fill stroke />`: mahkota pohon atau semak dengan tepi bergelombang, gerombol daun terang ke arah matahari dan gelap di bawah, plus lengkung bayangan sub-gerombol.
- `<GrassTuft x y fill stroke sway />`: rumput besar di foreground, helai terpisah dengan urat tengah terang, bayangan di pangkal dan ujung, dan warna tiap helai sedikit beda.
- `Rough` (displacement) ada tetapi mati: di 1080p tepinya bergerigi dan render 2-2,5x lebih lama. `PaperGrain` (layar penuh) hanya untuk scene kartu tanpa tokoh, karena ikut menutup wajah.
- Jangan pernah membungkus caption, badge, kartu, teks, tokoh, atau wajah. Biaya: sekitar 30% lebih lama per frame (26 s jadi 34 s untuk 60 frame di pilot pertama).
- Contoh 2D channel ini: `output/sejarah-nusantara/benteng-buton`.

## Caption Narasi (`<NarrationCaptions>`)

Caption per kata untuk satu trek narasi. Salin `captions.ts` dan `NarrationCaptions.tsx` ke `src/components/`, lalu pasang sekali di root komposisi, di atas scene.

```tsx
import words from "../public/audio/narration-words.json";
import { wordsToCaptions } from "./components/captions";
import { NarrationCaptions } from "./components/NarrationCaptions";

const captions = wordsToCaptions(words);

<NarrationCaptions
  captions={captions}
  {...spec.captions}
  sideMargin={theme.safeSide}
  fontFamily={theme.fontDisplay}
  fontSize={theme.sizeCaption}
  color={theme.text}
  outlineColor={theme.panel}
/>
```

Package `@remotion/captions` dipakai untuk tipe `Caption`, jadi harus ada di `node_modules`. Elemen Basic Captions tidak dipakai karena menampilkan halaman berisi banyak kata, sedangkan formula butuh 1–2 kata per tampilan dan penggantian teks.

## 2. Object Movement Presets (`<MotionItem>`, `usePuppetMotion`, `<PulseRippleSVG>`)

| Preset ID | Komponen / Hook | Perilaku |
|---|---|---|
| `spring-pop` | `<MotionItem preset="spring-pop" index={i}>` | Muncul membal dengan fisika pegas (`damping: 14, stiffness: 140`) |
| `staggered-cascade` | `<MotionItem preset="staggered-cascade" index={i}>` | Kartu/daftar muncul berurutan dengan jeda antar item |
| `kinetic-whip` | `<MotionItem preset="kinetic-whip" index={i}>` | Slide cepat dengan kurva `Easing.bezier(0.16, 1, 0.3, 1)` |
| `puppet-sway` | `usePuppetMotion({ speed: 0.09 })` | Ayunan sendi kepala, lengan, kaki, dan napas torso karakter 2D |
| `pulse-ripple` | `<PulseRippleSVG cx={540} cy={1260} />` | Gelombang kejut/cahaya konsentris periodik |

## CoverBadge

Every video shows a badge and a cover title from frame 0. `CoverBadge.tsx` draws both over the hook, fades the title out and moves the badge to the top-left corner for the rest of the video.

- **Badge text:** the channel's `cover.badge` in `style-library/channel-defaults.json`, for example `label="SEJARAH NUSANTARA"`. A series episode uses the series label instead: `SeriesBadge.tsx` wraps `CoverBadge` and builds "SERIES · TAHAP n/total", or takes the bible's text, for example `label="SERIES MAJAPAHIT · BAGIAN 2 DARI 7"`. Number a stage series by stage, not by release order.
- **Cover title:** a short title, 2 to 5 words, from the video's title. It does not give away the reveal.
- Badge and title sit inside the centre 3:4 crop (y 240–1680) that Instagram and TikTok profile grids show, so frame 30 works as the cover. Keep both away from the bottom-left, where TikTok shows the view count.
- Mount once at the composition root, above the scenes and below the captions. The narration still starts at frame 0; the title does not replace the hook.
- Export the cover with `npx remotion still <id> out/cover.png --frame=30` for Instagram's "Add from camera roll". TikTok and YouTube use the frame near 0:01.

## NameTag

`NameTag.tsx` puts a name on a figure that is not drawn or is only a stand-in, for example a ruler shown by clothing and title card instead of a face, or a faceless crowd. Draw it inside the same camera `Layer` as the stand-in, from its first appearance, and fade it out when the camera moves it under the badge, a card or the caption band.

## View

`View.tsx` is a camera drawn as an SVG `transform` instead of a CSS `scale`. Use it when a shot zooms past about 3×, for example from a whole figure into a small detail, so vector art stays sharp. It takes the same `cameraKeys` as `Layer`. `useZoom(keys)` returns the zoom at the current frame, for fading detail in as the camera goes deep.



## Helper layout (`amal/AmalKit.tsx`)

File warisan; format yang dulu memakainya sudah dihapus. Bagian yang masih umum: `SAFE` (safe area TikTok/IG: x 80–930, y 240–1440), `HookBlock`, `HookLine`, `BigNumber`, `wordsToPhrases()` dan `PhraseCaptions`, `cameraAt`/`Camera`/`toScreen` (track kamera dari spec lewat `amal/SceneTrack.ts`), `Headline`, `toPages`/`PillCaptions`, `Vignette`, `Dust`, `Sparkle`, `gradeColor`. Salin bersama `cinema/keyCurve.ts` ke `src/components/`. Cek still dengan `style-library/safe-area-1080x1920.png`.

## Rig tokoh (`art/Kit.tsx`, `cast/GwiPerson.tsx`)

- **`art/Kit.tsx`:** disalin ke `src/art/Kit.tsx`, sumber tunggal rig tokoh untuk 3D POV dan panggung 2D. Satu gambar dengan dua pintu: `Person` membaca tema global `T` (3D POV), `Figure` menerima tema lewat prop `t` (panggung 2D, dengan `toLocal`, `Chip`, `Mark`, `Outlined`). Keduanya menerima `sit`, `legs`, `flip`, `opacity`, `frost`, `fingerL/R` dan `pin`. Jangan salin rig dari video lain; prop khusus video masuk ke salinan project, dan perbaikan rig ikut masuk ke file kit.
- **`cast/GwiPerson.tsx`:** disalin ke `src/cast/GwiPerson.tsx`, sumber tunggal tokoh tanpa wajah (`Person`, `PersonSpec`, `handAt`; berdiri, duduk, berlutut; warna lewat prop, `ground` dan `ink` kalau dunianya berbeda dari `GWI_GROUND`/`GWI_INK`). Aturan yang sama: jangan salin dari video lain, dan perbaikan rig ikut masuk ke file kit.

## Kostum daerah dan zaman (`art/costumes.ts`, semua channel)

Kostum digambar oleh satu gambar tokoh di `art/Kit.tsx`, jadi `Person` (3D POV) dan `Figure` (panggung 2D) memakai kostum yang sama. Video 2D dan 3D dari cerita yang sama punya tokoh yang sama.

- Salin `art/costumes.ts` di samping `src/art/Kit.tsx`, lalu beri prop `costume="<id>"` (atau objek `Costume`) ke `Person`, `Figure` atau `figure()`.
- Bagian: penutup kepala (`kampurui`), warna baju dan kerah, sarung bergaris (`lutut`/`betis`), ikat pinggang, keris, tombak di tangan kanan, perisai di tangan kiri. Senjata hanya digambar kalau tangan itu tidak memegang benda lain (`holdL`/`holdR` menang).
- Tampak belakang (`pov/Figure.tsx`): kepala tertutup warna penutup kepala, kerah tokoh kamu disembunyikan.
- Setiap kostum mencatat `region`, `era`, `sources` dan `status`. `rekonstruksi` berarti ada bagian yang disimpulkan; tulis itu di `Fakta & Sumber`. Kostum baru wajib punya sumber.
- Isi sekarang: `buton-adat` (terverifikasi) dan `buton-prajurit` (rekonstruksi: tombak dan perisai). Contoh: `output/sejarah-nusantara/tes-edge-15s` (2D) dan `tes-edge-15s-3d` (3D).

## 3D POV: kamera di dalam dunia (`pov/`, semua channel)

Satu dari dua cara panggung (`staging` di `channel-defaults.json`). Agen memilih `stage-2d` atau `pov-3d` per video di Gate 1, memakai panduan `skills/motion-brainstorming/references/staging.md`. Dunia dibangun dalam meter, dan kamera pinhole SVG berdiri di dalamnya. Tidak memakai Three.js: semuanya tetap SVG di dalam Remotion.

- **Salin:**
  - `pov/proj.ts` dan `pov/engine.tsx` ke `src/pov/`, plus `src/pov/host.tsx` yang diisi dari tema project (template: `pov/host.example.tsx`; engine hanya butuh `T.outline`, `T.strokeEnv`, beberapa warna `T.c`, `mixHex` dan `frostFilter`);
  - `cinema/Cinema.tsx`, `cinema/keyCurve.ts`, `cinema/DepthStage.tsx` dan `cinema/Texture.tsx` ke `src/components/`;
  - **Kalau memakai rig `art/Kit.tsx`:** `pov/person.tsx` dan `pov/Figure.tsx`, plus `art/Kit.tsx` (dengan `Person` yang menerima `sit` dan `legs`) dan `art/Stage.tsx` dari `motion-kit/art/` (sumber tunggal rig itu; jangan salin rig dari video lain, dan perbaikan rig ikut masuk ke file kit. Video panggung 2D menyalin file `art/Kit.tsx` yang sama dan memakai `Figure`-nya, lihat Rig tokoh).
- **Tokoh:** `actor(cs, pos, face, cast, key)` menaruh tokoh apa pun. `cast` = `{ heightM, units, draw }`, dan `draw` menerima view (`front`/`side`/`back`), flip dan `turn`. Seni samping memakai art video; tampak depan dan belakang digambar baru di unit yang sama. **Berputar:** putar arah hadap dengan `faceTurn(from, to, p)` selama 8 frame atau lebih (jangan lerp komponen x/z, jangan ganti arah dalam satu frame), dan beri `actor()` arah hadap frame sebelumnya sebagai argumen terakhir: `actor(cs, p.pos, p.face, cast, "prajurit", 1, prajuritAt(f - 1).face)`. Kalau arah hadap tokoh diatur per shot dan meloncat di cut, beri argumen itu hanya saat frame sebelumnya ada di shot yang sama (`CAM.shotIndex(f - 1) === i`). Haluskan `p` (misalnya `p * p * (3 - 2 * p)`) supaya lebar tokoh kembali pelan-pelan saat putarannya selesai. Jaga putaran di bawah 35° per frame (180° butuh 8 frame atau lebih setelah dihaluskan): di atas itu dianggap ganti arah mendadak dan tokoh tidak menyempit. Selama arah hadap berubah, tokoh menyempit menuju sudut pergantian gambar (card turn), jadi pergantian depan/samping/belakang tidak meloncat dalam satu frame. Tokoh yang diam tidak berubah. `figure()` (rig `art/Kit.tsx`, `person.tsx`) punya hal yang sama: argumen terakhirnya arah hadap frame sebelumnya, dan `figureWidth(cs, pos, face, was)` memberi lebar tokoh frame itu untuk argumen terakhir `handAt`, supaya tangan tetap di sasarannya selama berputar.
- **Kamera:** `makeCamera(shots, starts, { impacts, follow })` mengembalikan `cameraAt`, `motionBlur` dan `shotIndex`. Key ditulis sebagai `k(at, pos, target, f, ease, roll)`. Dua gerak `glide` berurutan yang searah melewati key tengahnya tanpa berhenti (`keyCurve.ts`); ease lain tetap dari diam ke diam.
- **Set:**
  - bentuk dasar: `box` (berbayang sesuai cahaya, dengan `tex` dan `win`), `flat`, `cylinder`, `sprite`, `actor` (dan `figure` untuk rig `art/Kit.tsx`);
  - bayangan: `castShadow` dan `feetShadow`;
  - transformasi: `tipXf`;
  - urutan gambar: diurutkan dari jauh ke dekat lewat `d`.
- **Render:** `PovFrame` membawa mood, lampu, rays, beats, depth of field, motion blur, frost dan overlay.
- **Aturan review pertama (9 Des 2026):**
  - tinggi duduk diatur dengan `sitFor`/`hipAt`;
  - figur di ranjang memakai `legs={false}`;
  - tulisan di permukaan dipetakan dengan `affineTo`;
  - tekstur ditempelkan ke permukaannya dengan `TexOver tf={texTf(cs, worldPts)}`;
  - langit siang memakai `daySky`;
  - tangan yang bersentuhan dihitung dari satu titik dunia dengan `handAt`.
- **Langit:** `daySky(cs, f, sun, key, tint)` membuat gradasi yang menempel di horizon, cahaya matahari dan awan; warna dari `T.c.skyTop`/`skyLow` (dan `skyDeep` opsional).
- **Contoh:** belum ada pilot `pov-3d` di channel ini; template awal `pov/host.example.tsx`. Video `pov-3d` pertama yang disetujui menjadi referensi.
