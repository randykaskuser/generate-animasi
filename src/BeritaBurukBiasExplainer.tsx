import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  DedaunCharacter,
  DedaunForegroundDesk,
  DedaunSceneShell,
  DedaunTopInfoCard,
  SceneSfxCue,
  VehicleSfxCue,
} from "./components/dedaun";
import type { WordCue } from "./components/dedaun/DedaunSubtitle";
import subtitlesData from "../content/berita-buruk-negativity-bias/subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = subtitlesData.totalFrames; // 3094 frames (103.13s)

// Exact narration pause midpoints locked from content/berita-buruk-negativity-bias/subtitles.json
const SCENE_1_START = 0;
const SCENE_1_DUR = 641; // 0..641: Linimasa Sosial Media di Warung Kopi (Kabar Baik vs Kontroversi)
const SCENE_2_START = 641;
const SCENE_2_DUR = 600; // 641..1241: Negativity Bias — Warisan Otak Purba di Alam Liar
const SCENE_3_START = 1241;
const SCENE_3_DUR = 597; // 1241..1838: Alarm Amigdala di Otak Bereaksi Instan pada Ancaman
const SCENE_4_START = 1838;
const SCENE_4_DUR = 637; // 1838..2475: Algoritma Digital Memanen Amarah & Engagement
const SCENE_5_START = 2475;
const SCENE_5_DUR = DURATION_IN_FRAMES - SCENE_5_START; // 2475..3094: Kebaikan Tetap Tumbuh & Bijak Memilih Bacaan

// ----------------------------------------------------------------------------
// SCENE 1: LINIMASA DI WARUNG KOPI SORE — KABAR BAIK VS KONTROVERSI (0..641)
// ----------------------------------------------------------------------------
const Scene1LinimasaWarung: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Viral counter ticks exponentially for controversy post while good news stays quiet
  const viralShares = Math.floor(interpolate(frame, [40, 560], [12, 480], { extrapolateRight: "clamp" }));
  const goodLikes = Math.floor(interpolate(frame, [40, 560], [28, 142], { extrapolateRight: "clamp" }));
  const alertPulse = 1 + Math.sin(frame * 0.2) * 0.04;

  // Floating angry/shocked emoji reactions rising rapidly from the controversy post
  const reactions = [
    { icon: "😡", dx: -140, phase: 0 },
    { icon: "😱", dx: -55, phase: 16 },
    { icon: "🔥", dx: 45, phase: 32 },
    { icon: "💬", dx: 135, phase: 48 },
    { icon: "😡", dx: -10, phase: 24 },
  ];

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Warm Afternoon Sunset Sky behind Indonesian Warung */}
          <linearGradient id="warungAfternoonSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fed7aa" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>

          <radialGradient id="warungBulbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. Full-Canvas Indonesian Neighborhood Warung Kopi Interior & Open Street View */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#warungAfternoonSky)" />

        {/* Lush Tropical Trees & Village Roofs Visible Outside Open Warung */}
        <ellipse cx="140" cy="1120" rx="220" ry="200" fill="#15803d" opacity="0.65" />
        <ellipse cx="520" cy="1160" rx="260" ry="185" fill="#166534" opacity="0.6" />
        <ellipse cx="940" cy="1110" rx="230" ry="210" fill="#14532d" opacity="0.65" />

        {/* Wooden Warung Roof Eaves & Hanging Warm Bulb */}
        <rect x="0" y="400" width={VIDEO_WIDTH} height="34" fill="#78350f" stroke="#451a03" strokeWidth="4" />
        {/* Wooden Structural Posts Framing Warung */}
        <rect x="30" y="434" width="32" height="1130" fill="#92400e" stroke="#451a03" strokeWidth="4" />
        <rect x="1018" y="434" width="32" height="1130" fill="#92400e" stroke="#451a03" strokeWidth="4" />
        {/* Hanging Warm Incandescent Bulb */}
        <line x1="540" y1="434" x2="540" y2="490" stroke="#1e293b" strokeWidth="4" />
        <circle cx="540" cy="505" r="85" fill="url(#warungBulbGlow)" />
        <circle cx="540" cy="502" r="16" fill="#fef08a" stroke="#b45309" strokeWidth="3" />

        {/* 2. FLOATING SOCIAL MEDIA FEED BUBBLES HOVERING OVER THE WARUNG (Compact Organic Comparison) */}
        {/* Left Compact Bubble: Kabar Baik & Prestasi (Sepi Perhatian) */}
        <g id="goodNewsBubble" transform="translate(85, 575)">
          <rect x="0" y="0" width="420" height="335" rx="18" fill="rgba(255, 255, 255, 0.96)" stroke="#16a34a" strokeWidth="4" />
          <rect x="20" y="20" width="165" height="32" rx="16" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
          <text x="102" y="41" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#15803d">
            ✨ KABAR BAIK
          </text>
          <text x="24" y="92" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#0f172a">
            Pelajar Indonesia Raih
          </text>
          <text x="24" y="122" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#0f172a">
            Emas Olimpiade Sains 🏅
          </text>
          <text x="24" y="160" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#64748b">
            Aksi warga gotong royong &amp; prestasi
          </text>
          <text x="24" y="184" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#64748b">
            sering lewat begitu saja di linimasa...
          </text>
          <line x1="20" y1="220" x2="400" y2="220" stroke="#e2e8f0" strokeWidth="2.5" />
          {/* Quiet Low Engagement Metrics */}
          <rect x="20" y="242" width="380" height="68" rx="12" fill="#f1f5f9" />
          <text x="210" y="272" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#475569">
            ❤️ {goodLikes} Suka   •   ↪ 12 Bagikan
          </text>
          <text x="210" y="298" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#94a3b8">
            Sepi Perhatian &amp; Tenggelam Cepat
          </text>
        </g>

        {/* Right Compact Bubble: Konflik & Kontroversi (Viral Meledak!) */}
        <g id="badNewsBubble" transform={`translate(565, 575) scale(${alertPulse})`} style={{ transformOrigin: "780px 740px" }}>
          <rect x="0" y="0" width="430" height="335" rx="18" fill="rgba(15, 23, 42, 0.96)" stroke="#ef4444" strokeWidth="5" />
          <rect x="20" y="20" width="215" height="32" rx="16" fill="#dc2626" />
          <text x="127" y="41" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#ffffff">
            🚨 VIRAL &amp; KONTROVERSI!
          </text>
          <text x="24" y="92" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#ffffff">
            KONFLIK PANAS &amp; DRAMA
          </text>
          <text x="24" y="122" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#facc15">
            BIKIN WARGANET GERAM! 🔥
          </text>
          <text x="24" y="160" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#cbd5e1">
            Judul provokatif &amp; emosi marah langsung
          </text>
          <text x="24" y="184" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#cbd5e1">
            memancing jutaan komentar &amp; share!
          </text>
          <line x1="20" y1="220" x2="410" y2="220" stroke="#334155" strokeWidth="2.5" />
          {/* Exploding Engagement Metrics */}
          <rect x="20" y="242" width="390" height="68" rx="12" fill="#7f1d1d" stroke="#f87171" strokeWidth="2" />
          <text x="215" y="272" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#facc15">
            😡 1,4 Juta   •   ↪ {viralShares} Rb Bagikan!
          </text>
          <text x="215" y="298" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fecaca">
            Menyebar Luas dalam Hitungan Jam!
          </text>

          {/* Rising Floating Angry/Shocked Reaction Icons */}
          {reactions.map((r, i) => {
            const rise = ((frame * 2.2 + r.phase * 4) % 150);
            const op = interpolate(rise, [0, 30, 120, 150], [0, 1, 0.85, 0]);
            return (
              <text
                key={`rx-${i}`}
                x={215 + r.dx}
                y={10 - rise}
                textAnchor="middle"
                fontSize="30"
                opacity={op}
              >
                {r.icon}
              </text>
            );
          })}
        </g>

        {/* 3. Dark Warung Floor Base (Y = 1560..1920, high contrast for DedaunSubtitle) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#291305" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="REALITA LINIMASA MEDIA SOSIAL"
          line1="Kabar Prestasi & Kebaikan Sering Lewat Tanpa Perhatian"
          line2="Berita Konflik & Amarah Langsung Viral Jutaan Kali"
          line3="Fenomena Digital • Mengapa Sensasi Negatif Begitu Menular?"
          popScale={cardPop}
        />
      </svg>

      {/* Two Relatable Citizens Seated Behind Wooden Warung Counter (Natural Occlusion @ top = 1075) */}
      <div style={{ position: "absolute", left: 210, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>
      <div style={{ position: "absolute", left: 615, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="ibu_warung" scale={0.72} facing="left" action="idle" hideProps />
      </div>

      {/* FOREGROUND WOODEN WARUNG COUNTER (Natural Occlusion @ tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={80} width={920} tableY={1435}>
          {/* Traditional Glass Gorengan / Snack Jar on Left */}
          <g transform="translate(60, -82)">
            <rect x="0" y="10" width="95" height="72" rx="8" fill="rgba(224, 242, 254, 0.7)" stroke="#475569" strokeWidth="3.5" />
            <rect x="10" y="0" width="75" height="12" rx="4" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
            <circle cx="30" cy="60" r="14" fill="#d97706" stroke="#92400e" strokeWidth="2" />
            <circle cx="62" cy="60" r="14" fill="#ea580c" stroke="#9a3412" strokeWidth="2" />
            <circle cx="46" cy="40" r="13" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          </g>
          {/* Two Steaming Warung Coffee Glasses & Smartphone Resting on Counter */}
          <g transform="translate(360, -42)">
            <path d="M 0 8 L 36 8 L 32 42 L 4 42 Z" fill="#fef3c7" stroke="#451a03" strokeWidth="3" />
            <rect x="5" y="20" width="26" height="20" fill="#451a03" />
            {/* Smartphone tilted facing user */}
            <rect x="75" y="16" width="62" height="26" rx="5" fill="#0f172a" stroke="#ef4444" strokeWidth="3" />
          </g>
          <g transform="translate(740, -42)">
            <path d="M 0 8 L 36 8 L 32 42 L 4 42 Z" fill="#fef3c7" stroke="#451a03" strokeWidth="3" />
            <rect x="5" y="20" width="26" height="20" fill="#78350f" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 2: NEGATIVITY BIAS — WARISAN OTAK PURBA DI ALAM LIAR (641..1241)
// ----------------------------------------------------------------------------
const Scene2OtakPurba: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Rustling predator bush shake & pulsing red danger radar rings
  const bushShake = Math.sin(frame * 0.45) * 5;
  const radarRadius = 45 + ((frame * 3.2) % 130);
  const radarOpacity = interpolate(radarRadius, [45, 175], [0.85, 0]);
  const fireFlicker = 1 + Math.sin(frame * 0.35) * 0.12;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Prehistoric Tropical Savanna Dusk Sky */}
          <linearGradient id="savannaDuskSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="48%" stopColor="#9a3412" />
            <stop offset="82%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>

          <linearGradient id="savannaEarth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3f6212" />
            <stop offset="50%" stopColor="#365314" />
            <stop offset="100%" stopColor="#1c1917" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Prehistoric Savanna Dusk Sky & Ancient Volcano Ridge */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1320" fill="url(#savannaDuskSky)" />
        <circle cx="540" cy="840" r="125" fill="#fef08a" opacity="0.38" />
        <path
          d="M 0 1120 L 210 920 L 420 1050 L 660 885 L 910 1020 L 1080 940 L 1080 1320 L 0 1320 Z"
          fill="#431407"
          opacity="0.55"
        />

        {/* Ancient Savanna Ground & Jungle Clearing (Y = 1140..1920) */}
        <path d="M 0 1180 Q 540 1120 1080 1180 L 1080 1920 L 0 1920 Z" fill="url(#savannaEarth)" />

        {/* Ancient Shelter Cave / Rock Outcrop on Far Back Left */}
        <path d="M -20 1200 Q 110 960 270 1180 Z" fill="#44403c" stroke="#292524" strokeWidth="4" />
        <ellipse cx="115" cy="1150" rx="52" ry="62" fill="#0c0a09" />

        {/* 2. LEFT STIMULUS: SAFE SWEET BERRY BUSH (LOW URGENCY) */}
        <g id="safeBerryBush" transform="translate(175, 1345)">
          <ellipse cx="0" cy="30" rx="115" ry="72" fill="#15803d" stroke="#14532d" strokeWidth="4" />
          <ellipse cx="-55" cy="12" rx="62" ry="52" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
          <ellipse cx="55" cy="18" rx="68" ry="48" fill="#22c55e" stroke="#14532d" strokeWidth="3" />
          {/* Sweet Ripe Berries */}
          {[
            { x: -45, y: 10 },
            { x: -12, y: 24 },
            { x: 24, y: 4 },
            { x: 52, y: 28 },
            { x: -20, y: -12 },
          ].map((b, i) => (
            <circle key={`br-${i}`} cx={b.x} cy={b.y} r="9" fill="#f43f5e" stroke="#881337" strokeWidth="2" />
          ))}
          {/* Calm Label Above Berry Bush */}
          <g transform="translate(0, -108)">
            <rect x="-148" y="-28" width="296" height="58" rx="14" fill="rgba(15, 23, 42, 0.9)" stroke="#4ade80" strokeWidth="2.5" />
            <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
              🫐 BUAH MANIS (AMAN)
            </text>
            <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#cbd5e1">
              Terlewat pun tidak mengancam nyawa
            </text>
          </g>
        </g>

        {/* 3. RIGHT STIMULUS: RUSTLING DARK BUSH WITH GLOWING PREDATOR EYES (HIGH DANGER!) */}
        <g id="predatorBush" transform={`translate(885, 1335)`}>
          {/* Pulsing Red Danger Radar Rings */}
          <circle cx="0" cy="0" r={radarRadius} fill="none" stroke="#ef4444" strokeWidth="5" opacity={radarOpacity} />
          <circle cx="0" cy="0" r={Math.max(25, radarRadius - 42)} fill="none" stroke="#facc15" strokeWidth="3" opacity={radarOpacity * 0.8} />

          {/* Shaking Dark Jungle Bush */}
          <g transform={`translate(${bushShake}, 0)`}>
            <ellipse cx="0" cy="30" rx="135" ry="86" fill="#052e16" stroke="#022c22" strokeWidth="4.5" />
            <ellipse cx="-65" cy="8" rx="75" ry="60" fill="#14532d" stroke="#052e16" strokeWidth="3.5" />
            <ellipse cx="62" cy="14" rx="72" ry="56" fill="#064e3b" stroke="#052e16" strokeWidth="3.5" />
            {/* Fierce Glowing Yellow Tiger/Predator Eyes Peering Out! */}
            <ellipse cx="-24" cy="12" rx="14" ry="8" fill="#facc15" />
            <ellipse cx="24" cy="12" rx="14" ry="8" fill="#facc15" />
            <rect x="-26" y="6" width="4" height="12" fill="#0f172a" />
            <rect x="22" y="6" width="4" height="12" fill="#0f172a" />
          </g>

          {/* Urgent Red Alert Label Above Predator Bush */}
          <g transform="translate(-25, -118)">
            <rect x="-158" y="-28" width="316" height="58" rx="14" fill="rgba(127, 29, 29, 0.94)" stroke="#ef4444" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
              ⚠️ SUARA SEMAK &amp; PREDATOR!
            </text>
            <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#fecaca">
              Lengah 1 detik = Ancaman Nyawa!
            </text>
          </g>
        </g>

        {/* 4. Flickering Campfire at Left-Center Clearing (100% visible beside human) */}
        <g transform="translate(310, 1545)">
          <line x1="-38" y1="18" x2="38" y2="4" stroke="#78350f" strokeWidth="12" strokeLinecap="round" />
          <line x1="-34" y1="4" x2="34" y2="18" stroke="#451a03" strokeWidth="12" strokeLinecap="round" />
          <path
            d={`M -26 8 Q 0 ${-64 * fireFlicker} 26 8 Z`}
            fill="#f97316"
          />
          <path
            d={`M -14 8 Q 0 ${-40 * fireFlicker} 14 8 Z`}
            fill="#fef08a"
          />
        </g>

        {/* Attention Focus Red Arrow Pointing Cleanly from Human toward Predator Eyes (clear of warning box!) */}
        <path
          d="M 595 1355 Q 670 1315 735 1348"
          fill="none"
          stroke="#ef4444"
          strokeWidth="6"
          strokeDasharray="14 8"
          strokeLinecap="round"
        />
        <polygon points="746,1354 722,1356 732,1336" fill="#ef4444" />

        {/* 5. Dark Prehistoric Soil Foreground Base (Y = 1620..1920, high contrast for subtitle) */}
        <rect x="0" y="1620" width={VIDEO_WIDTH} height="300" fill="#0c0a09" />
        <rect x="0" y="1614" width={VIDEO_WIDTH} height="12" fill="#292524" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="NEGATIVITY BIAS (OTAK PURBA)"
          line1="Warisan Naluri Bertahan Hidup Nenek Moyang di Alam Liar"
          line2="Otak Memprioritaskan Sinyal Ancaman di Atas Kabar Aman"
          line3="Psikologi Evolusi • Waspada Bahaya = Kunci Selamat"
          popScale={cardPop}
        />
      </svg>

      {/* Alert Human Standing in Prehistoric Clearing Snapping Attention Toward Predator */}
      <div style={{ position: "absolute", left: 390, top: 1185, zIndex: 25 }}>
        <DedaunCharacter role="rakyat_jelata" scale={0.7} facing="right" action="shocked" hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 3: ALARM AMIGDALA DI OTAK BEREAKSI INSTAN (1241..1838)
// ----------------------------------------------------------------------------
const Scene3AlarmAmigdala: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  // Pulsing red amygdala alarm rings & lightning bolt progress
  const alarmWave = 24 + ((frame * 3.8) % 110);
  const alarmOpacity = interpolate(alarmWave, [24, 134], [0.95, 0]);
  const boltFlash = 0.65 + 0.35 * Math.sin(frame * 0.38);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="amygdalaRoomBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090d16" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          <radialGradient id="amygdalaRedGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#dc2626" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#090d16" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. Full-Canvas Evening Living Room / Study Wall */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#amygdalaRoomBg)" />
        {/* Warm Wooden Lower Wall Wainscoting */}
        <rect x="0" y="1220" width={VIDEO_WIDTH} height="340" fill="#451a03" opacity="0.45" />
        <line x1="0" y1="1220" x2={VIDEO_WIDTH} y2="1220" stroke="#92400e" strokeWidth="5" />

        {/* 2. ORGANIC ILLUSTRATED HUMAN BRAIN WITH LIVE AMYGDALA THREAT RADAR (Y = 480..985) */}
        <g id="organicBrainAmygdala">
          {/* Glowing Red Alarm Aura Centered on Amygdala */}
          <circle cx="575" cy="765" r="215" fill="url(#amygdalaRedGlow)" />

          {/* Organic Brain Silhouette */}
          <path
            d="M 270 760 C 245 655 315 555 430 550 C 480 515 585 510 655 545 C 770 550 840 645 815 760 C 820 845 750 925 650 915 C 600 945 520 940 475 900 C 375 920 265 860 270 760 Z"
            fill="rgba(15, 23, 42, 0.9)"
            stroke="#94a3b8"
            strokeWidth="5"
          />

          {/* Slow Gentle Green Signal (Good News — Slow Response) on Left */}
          <path
            d="M 145 715 Q 230 685 315 715 T 435 715"
            fill="none"
            stroke="#4ade80"
            strokeWidth="4.5"
            strokeDasharray="10 10"
            opacity="0.7"
          />
          <circle cx="345" cy="715" r="14" fill="#15803d" stroke="#4ade80" strokeWidth="3" />

          {/* BLAZING FAST RED-GOLD LIGHTNING SIGNAL (Bad News -> Instant Amygdala Trigger!) */}
          <path
            d="M 945 695 L 825 715 L 850 740 L 725 745 L 745 768 L 595 765"
            fill="none"
            stroke="#ef4444"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={boltFlash}
          />
          <path
            d="M 945 695 L 825 715 L 850 740 L 725 745 L 745 768 L 595 765"
            fill="none"
            stroke="#fef08a"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* AMYGDALA ALARM CORE (Pulsing Red Center!) */}
          <circle cx="575" cy="765" r={alarmWave} fill="none" stroke="#ef4444" strokeWidth="5" opacity={alarmOpacity} />
          <circle cx="575" cy="765" r={Math.max(18, alarmWave - 36)} fill="none" stroke="#facc15" strokeWidth="3" opacity={alarmOpacity * 0.85} />
          <circle cx="575" cy="765" r="34" fill="#dc2626" stroke="#facc15" strokeWidth="4.5" />
          <text x="575" y="776" textAnchor="middle" fontSize="30">🚨</text>
        </g>

        {/* Compact Anatomical Callout Pills Below Brain (@ Y = 1005) */}
        <g transform="translate(275, 1005)">
          <rect x="-170" y="-26" width="340" height="54" rx="27" fill="rgba(15, 23, 42, 0.92)" stroke="#4ade80" strokeWidth="2.5" />
          <text x="0" y="-2" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#4ade80">
            KABAR DAMAI (RESPON LAMBAT)
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#94a3b8">
            Otak Merasa Aman &amp; Santai
          </text>
        </g>

        <g transform="translate(765, 1005)">
          <rect x="-215" y="-26" width="430" height="54" rx="27" fill="rgba(127, 29, 29, 0.94)" stroke="#ef4444" strokeWidth="3" />
          <text x="0" y="-2" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#facc15">
            ALARM AMIGDALA MENYALA INSTAN! 🚨
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="800" fill="#fecaca">
            Memaksa Jari Berhenti &amp; Fokus ke Ancaman
          </text>
        </g>

        {/* 3. Dark Floor Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#090d16" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#1e293b" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="ALARM AMIGDALA DI OTAK"
          line1="Otak Terprogram Jauh Lebih Peka terhadap Bahaya & Amarah"
          line2="Judul Provokatif Seketika Menyalakan Radar Ancaman Amigdala"
          line3="Neurosains Perhatian • Mengapa Jari Sulit Berhenti Menggulir"
          popScale={cardPop}
        />
      </svg>

      {/* Character Seated Behind Desk Staring Intently at Red-Lit Smartphone */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      {/* FOREGROUND DESK WITH SMARTPHONE FACING CHARACTER (Natural Occlusion @ tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={140} width={800} tableY={1435} bodyFill="#5c2d0c" panelFill="#451a03" trimFill="#78350f">
          {/* Glowing Smartphone on Stand Facing Character (We see the dark back + red screen glow on his face) */}
          <g transform="translate(345, -108)">
            <ellipse cx="55" cy="40" rx="85" ry="48" fill="#ef4444" opacity="0.28" />
            <rect x="18" y="0" width="74" height="106" rx="12" fill="#1e293b" stroke="#94a3b8" strokeWidth="3.5" />
            <circle cx="40" cy="22" r="6" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
            <circle cx="40" cy="38" r="6" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 4: ALGORITMA DIGITAL MEMANEN AMARAH & ENGAGEMENT (1838..2475)
// ----------------------------------------------------------------------------
const Scene4AlgoritmaDigital: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const gearRot = (frame * 2.4) % 360;
  const waveShift = (frame * 6) % 180;

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="nightCityGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#020617" />
            <stop offset="55%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>

          <radialGradient id="algoGearGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#ef4444" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. Full-Canvas Modern Night City Skyline Glowing with Digital Activity */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#nightCityGrad)" />

        {/* Distant Indonesian City High-Rise Silhouettes with Lit Apartment Windows */}
        {[
          { x: 20, w: 140, h: 420 },
          { x: 175, w: 120, h: 340 },
          { x: 315, w: 155, h: 460 },
          { x: 640, w: 145, h: 430 },
          { x: 805, w: 125, h: 360 },
          { x: 945, w: 120, h: 440 },
        ].map((b, i) => (
          <g key={`bld-${i}`}>
            <rect x={b.x} y={1450 - b.h} width={b.w} height={b.h} fill="#0f172a" stroke="#1e293b" strokeWidth="3" />
            {[0, 1, 2, 3, 4].map((row) => (
              <g key={`bw-${i}-${row}`}>
                <rect x={b.x + 22} y={1485 - b.h + row * 56} width="26" height="22" rx="2" fill="#facc15" opacity={row % 2 === 0 ? 0.55 : 0.25} />
                <rect x={b.x + b.w - 48} y={1485 - b.h + row * 56} width="26" height="22" rx="2" fill="#38bdf8" opacity={row % 2 === 1 ? 0.55 : 0.22} />
              </g>
            ))}
          </g>
        ))}

        {/* 2. LIVING NEON ALGORITHM ENGINE SPIRALING ABOVE THE NIGHT CITY (Y = 480..1040) */}
        <g id="digitalAlgorithmEngine" transform="translate(540, 745)">
          <circle cx="0" cy="0" r="250" fill="url(#algoGearGlow)" />

          {/* Viral Network Distribution Arcs Shooting Outward to City Smartphones */}
          {[
            { x2: -365, y2: -135, label: "😡 MARAH" },
            { x2: 365, y2: -135, label: "😱 TAKUT" },
            { x2: -375, y2: 145, label: "💬 DEBAT" },
            { x2: 375, y2: 145, label: "🔁 SHARE 10x" },
          ].map((branch, idx) => (
            <g key={`br-${idx}`}>
              <line x1="0" y1="0" x2={branch.x2} y2={branch.y2} stroke="#ef4444" strokeWidth="5" opacity="0.55" />
              <line
                x1="0"
                y1="0"
                x2={branch.x2}
                y2={branch.y2}
                stroke="#facc15"
                strokeWidth="4.5"
                strokeDasharray="18 162"
                strokeDashoffset={-waveShift}
                strokeLinecap="round"
              />
              {/* Compact Glowing Emotion Node Pill */}
              <g transform={`translate(${branch.x2}, ${branch.y2})`}>
                <rect x="-86" y="-24" width="172" height="48" rx="24" fill="rgba(127, 29, 29, 0.94)" stroke="#f87171" strokeWidth="3" />
                <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fef08a">
                  {branch.label}
                </text>
              </g>
            </g>
          ))}

          {/* Rotating Central Algorithm Gear Wheel */}
          <g transform={`rotate(${gearRot})`}>
            <circle cx="0" cy="0" r="108" fill="#0f172a" stroke="#f97316" strokeWidth="10" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <rect
                key={`tooth-${deg}`}
                x="-14"
                y="-132"
                width="28"
                height="30"
                rx="5"
                fill="#f97316"
                stroke="#7c2d12"
                strokeWidth="2.5"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx="0" cy="0" r="76" fill="#1e293b" stroke="#facc15" strokeWidth="4" strokeDasharray="12 8" />
          </g>
          <text x="0" y="-6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#facc15">
            ALGORITMA
          </text>
          <text x="0" y="18" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#ffffff">
            ENGAGEMENT
          </text>
        </g>

        {/* Compact Explanation Tag Above Balcony (@ Y = 1020) */}
        <g transform="translate(540, 1020)">
          <rect x="-285" y="-24" width="570" height="48" rx="24" fill="rgba(15, 23, 42, 0.94)" stroke="#f97316" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="900" fill="#fed7aa">
            🔥 Emosi Panas = Durasi Layar Lebih Lama = Dipromosikan Sistem
          </text>
        </g>

        {/* 3. Foreground Apartment Balcony Ledge & Dark Night Base (Y = 1560..1920) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#020617" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="ALGORITMA MEMANEN AMARAH"
          line1="Sistem Digital Memanfaatkan Celah Biologis Otak Manusia"
          line2="Marah & Takut Memicu Keterlibatan (Engagement) Tertinggi"
          line3="Ekonomi Perhatian • Semakin Panas, Semakin Cepat Menyebar"
          popScale={cardPop}
        />
      </svg>

      {/* Character Standing at Night Balcony Looking Shocked at Phone */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="shocked" hideProps />
      </div>

      {/* Foreground Apartment Balcony Concrete Rail (Natural Occlusion @ tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={40} width={1000} tableY={1435} bodyFill="#1e293b" panelFill="#0f172a" trimFill="#475569" />
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// SCENE 5: KEBAIKAN TETAP TUMBUH & MENJAGA KETENANGAN HATI (2475..3094)
// ----------------------------------------------------------------------------
const Scene5BijakMemilih: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  const leafSway = Math.sin(frame * 0.06) * 5;
  const sparklePulse = 0.55 + 0.45 * Math.sin(frame * 0.14);

  return (
    <AbsoluteFill>
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute" }}>
        <defs>
          {/* Radiant Golden Morning Indonesian Porch Sky */}
          <linearGradient id="peacefulMorningSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="55%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <linearGradient id="morningSunRay" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Full-Canvas Radiant Morning Indonesian Home Porch & Garden */}
        <rect x="0" y="0" width={VIDEO_WIDTH} height="1560" fill="url(#peacefulMorningSky)" />
        {/* Warm Morning Sun */}
        <circle cx="885" cy="545" r="88" fill="#fef08a" opacity="0.85" />
        <polygon points="885,480 1080,620 420,1560 40,1560" fill="url(#morningSunRay)" />

        {/* Lush Swaying Green Tropical Garden Foliage Behind Porch */}
        <g transform={`translate(145, 1140) rotate(${leafSway * 0.6})`}>
          <ellipse cx="0" cy="-60" rx="175" ry="165" fill="#15803d" opacity="0.85" />
          <ellipse cx="140" cy="-20" rx="145" ry="135" fill="#16a34a" opacity="0.85" />
        </g>
        <g transform={`translate(935, 1130) rotate(${-leafSway * 0.6})`}>
          <ellipse cx="0" cy="-65" rx="185" ry="175" fill="#15803d" opacity="0.85" />
          <ellipse cx="-145" cy="-15" rx="145" ry="130" fill="#22c55e" opacity="0.82" />
        </g>

        {/* Wooden Home Porch Columns & Railing */}
        <rect x="45" y="420" width="34" height="1140" fill="#78350f" stroke="#451a03" strokeWidth="4" />
        <rect x="1001" y="420" width="34" height="1140" fill="#78350f" stroke="#451a03" strokeWidth="4" />
        <rect x="45" y="1245" width="990" height="22" fill="#92400e" stroke="#451a03" strokeWidth="3.5" />

        {/* Terracotta Potted Plants on Porch Ledge */}
        <g transform="translate(115, 1150)">
          <polygon points="10,45 78,45 68,95 20,95" fill="#c2410c" stroke="#7c2d12" strokeWidth="3" />
          <ellipse cx="44" cy="30" rx="34" ry="26" fill="#16a34a" stroke="#14532d" strokeWidth="2.5" />
        </g>
        <g transform="translate(875, 1150)">
          <polygon points="10,45 78,45 68,95 20,95" fill="#c2410c" stroke="#7c2d12" strokeWidth="3" />
          <ellipse cx="44" cy="30" rx="34" ry="26" fill="#22c55e" stroke="#14532d" strokeWidth="2.5" />
        </g>

        {/* Floating Calm Mind Badges & Warm Sparkles in Morning Breeze (Y = 670..880) */}
        <g transform="translate(540, 745)">
          <circle cx="0" cy="0" r="92" fill="#fef08a" opacity={0.32 * sparklePulse} />
          <circle cx="0" cy="0" r="64" fill="#dcfce7" stroke="#16a34a" strokeWidth="4" />
          <text x="0" y="20" textAnchor="middle" fontSize="56">🌿</text>
        </g>

        <g transform="translate(540, 895)">
          <rect x="-275" y="-26" width="550" height="54" rx="27" fill="rgba(15, 23, 42, 0.9)" stroke="#4ade80" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#4ade80">
            ✨ JEDA SEBELUM PERCAYA • SARING SEBELUM BERBAGI
          </text>
        </g>

        {/* 2. Dark Warm Porch Floor Base (Y = 1560..1920, ultra-clean contrast for subtitle) */}
        <rect x="0" y="1560" width={VIDEO_WIDTH} height="360" fill="#291305" />
        <rect x="0" y="1552" width={VIDEO_WIDTH} height="16" fill="#451a03" />

        {/* Top Educational Information Card (Z-TOP) */}
        <DedaunTopInfoCard
          title="BIJAK MENJAGA KETENANGAN HATI"
          line1="Kebaikan Tetap Tumbuh Setiap Hari Meski Tak Selalu Viral"
          line2="Kenali Bias Otak Sendiri agar Tak Mudah Terpancing Amarah"
          line3="Literasi Emosi • Kendalikan Apa yang Masuk ke Pikiran Anda"
          popScale={cardPop}
        />
      </svg>

      {/* Same Character Refreshed, Calm & Smiling Behind Wooden Porch Table */}
      <div style={{ position: "absolute", left: 390, top: 1075, zIndex: 20 }}>
        <DedaunCharacter role="perantau" scale={0.72} facing="right" action="proud" hideProps />
      </div>

      {/* FOREGROUND WOODEN PORCH TABLE WITH PHONE FACE-DOWN, BOOK & WARM TEA (tableY = 1435) */}
      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} style={{ position: "absolute", zIndex: 30, pointerEvents: "none" }}>
        <DedaunForegroundDesk x={120} width={840} tableY={1435}>
          {/* Steaming Morning Tea Cup on Left */}
          <g transform="translate(95, -40)">
            <ellipse cx="26" cy="36" rx="26" ry="7" fill="rgba(0,0,0,0.22)" />
            <path d="M 8 8 L 44 8 L 39 34 L 13 34 Z" fill="#ffffff" stroke="#475569" strokeWidth="3" />
            <path d="M 44 13 Q 56 20 44 28" fill="none" stroke="#475569" strokeWidth="3.5" />
            <path d="M 20 -4 Q 14 -16 22 -26" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.75" strokeLinecap="round" />
            <path d="M 32 -2 Q 38 -14 30 -24" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.75" strokeLinecap="round" />
          </g>
          {/* Open Inspiring Book in Center */}
          <g transform="translate(310, -24)">
            <polygon points="0,24 110,8 110,28 0,28" fill="#fef9c3" stroke="#92400e" strokeWidth="3" />
            <polygon points="110,8 220,24 220,28 110,28" fill="#ffffff" stroke="#92400e" strokeWidth="3" />
          </g>
          {/* Smartphone Placed Calmly Face-Down on Right (Taking a Mindful Break) */}
          <g transform="translate(625, -14)">
            <rect x="0" y="0" width="96" height="14" rx="5" fill="#334155" stroke="#0f172a" strokeWidth="3" />
            <text x="48" y="-12" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="12" fontWeight="900" fill="#15803d">
              🔇 MODE TENANG
            </text>
          </g>
        </DedaunForegroundDesk>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------
// MAIN EXPLAINER COMPOSITION (Dedaun Style / Negeri Dongeng)
// ----------------------------------------------------------------------------
export const BeritaBurukBiasExplainer: React.FC = () => {
  return (
    <DedaunSceneShell
      narrationFile="audio/berita_buruk_bias_narasi.mp3"
      subtitleWords={subtitlesData.words as WordCue[]}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="PSIKOLOGI EVOLUSI & SOSIAL MEDIA"
      badgeTitle="KENAPA BERITA BURUK CEPAT VIRAL?"
      bgmVolume={0.14}
      sfxLayer={
        <>
          {/* Scene 1: Notification burst at warung */}
          <SceneSfxCue from={35} sfx="stamp" volume={0.38} />
          <SceneSfxCue from={280} sfx="stamp" volume={0.44} />

          {/* Scene 2: Prehistoric predator alert cue */}
          <SceneSfxCue from={SCENE_2_START + 80} sfx="stamp" volume={0.45} />

          {/* Scene 3: Amygdala alarm activation ping */}
          <SceneSfxCue from={SCENE_3_START + 45} sfx="stamp" volume={0.48} />

          {/* Scene 4: Night city ambiance + algorithm engagement trigger */}
          <SceneSfxCue from={SCENE_4_START + 30} sfx="stamp" volume={0.42} />
          <VehicleSfxCue from={SCENE_4_START + 140} kind="car_pass" durationInFrames={100} volume={0.28} />

          {/* Scene 5: Calm morning closure chime */}
          <SceneSfxCue from={SCENE_5_START + 25} sfx="stamp" volume={0.36} />
        </>
      }
    >
      {/* 5 Sequential Scenes wrapped cleanly in <Sequence> for exact local frame sync */}
      <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_DUR}>
        <Scene1LinimasaWarung />
      </Sequence>
      <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_DUR}>
        <Scene2OtakPurba />
      </Sequence>
      <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_DUR}>
        <Scene3AlarmAmigdala />
      </Sequence>
      <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_DUR}>
        <Scene4AlgoritmaDigital />
      </Sequence>
      <Sequence from={SCENE_5_START} durationInFrames={SCENE_5_DUR}>
        <Scene5BijakMemilih />
      </Sequence>
    </DedaunSceneShell>
  );
};
