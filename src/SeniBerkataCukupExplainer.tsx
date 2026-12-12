import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Series,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  DedaunCharacter,
  DedaunSubtitle,
  Watermark,
  WordCue,
} from "./components/dedaun";
import { CoverBadge } from "./components/timeforge/CoverBadge";
import subtitlesData from "../content/seni-berkata-cukup/subtitles.json";

export const DURATION_IN_FRAMES = 2405; // 78.96s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// SCENE 1 (0 - 420f | 420f): GELISAH KARENA MEMBANDINGKAN DIRI DENGAN ORANG LAIN
// ============================================================================
const Scene1GelisahMembandingkanDiri: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  // Neighbor's luxury car driving forward (left-to-right, headlight on right)
  const carX = interpolate(frame, [0, 420], [-220, 1140]);
  const wheelRot = frame * 12;

  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="afternoonCompareSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="55%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
        </defs>

        {/* Afternoon Sky */}
        <rect x="0" y="0" width="1080" height="1480" fill="url(#afternoonCompareSky)" />

        {/* LEFT SIDE: Protagonist's Neat, Comfortable Humble Home (Actually Enough!) */}
        <g transform="translate(55, 840)">
          <polygon points="-25,160 210,15 445,160" fill="#c2410c" stroke="#1e293b" strokeWidth="5.5" />
          <rect x="0" y="160" width="420" height="480" fill="#fef9c3" stroke="#1e293b" strokeWidth="5.5" />
          <rect x="55" y="340" width="110" height="300" rx="6" fill="#92400e" stroke="#1e293b" strokeWidth="5" />
          <rect x="215" y="320" width="155" height="145" rx="8" fill="#bae6fd" stroke="#1e293b" strokeWidth="5" />
          <rect x="35" y="210" width="350" height="58" rx="12" fill="#dcfce7" stroke="#15803d" strokeWidth="3.5" />
          <text x="210" y="246" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#166534">
            ✓ RUMAH NYAMAN &amp; KEBUTUHAN CUKUP
          </text>
        </g>

        {/* RIGHT SIDE: Neighbor's Towering Luxury Villa & Glass Showroom (Standard Orang Lain) */}
        <g transform="translate(555, 640)">
          <rect x="0" y="0" width="470" height="840" fill="#334155" stroke="#0f172a" strokeWidth="6" />
          <rect x="35" y="55" width="400" height="270" rx="10" fill="#0ea5e9" stroke="#0f172a" strokeWidth="5" />
          <rect x="35" y="365" width="400" height="260" rx="10" fill="#38bdf8" stroke="#0f172a" strokeWidth="5" />
          <rect x="35" y="665" width="400" height="64" rx="12" fill="#450a0a" stroke="#ef4444" strokeWidth="4" />
          <text x="235" y="705" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="19" fontWeight="900" fill="#fde047">
            ✨ STANDAR KEMilAU ORANG LAIN
          </text>
        </g>

        {/* Sidewalk & Compact Street at Bottom (Y: 1480 to 1920) */}
        <rect x="0" y="1480" width="1080" height="140" fill="#cbd5e1" stroke="#0f172a" strokeWidth="5" />
        <rect x="0" y="1620" width="1080" height="300" fill="#334155" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1775" x2="1080" y2="1775" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />

        {/* Protagonist's Anxious Comparison Thought Bubble */}
        <g transform={`translate(75, 480) scale(${cardPop})`}>
          <rect x="0" y="0" width="450" height="125" rx="22" fill="#ffffff" stroke="#ef4444" strokeWidth="5" />
          <text x="225" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#dc2626">
            &quot;Kok hidup orang lain kelihatan lebih mewah?&quot;
          </text>
          <text x="225" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="700" fill="#475569">
            Lupa Mensyukuri Apa yang Sudah Dimiliki
          </text>
        </g>

        {/* Top Info Container Rendered in Foreground Layer (Y=168..375) */}
        <g transform={`translate(70, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="940"
            height="195"
            rx="24"
            fill="rgba(254, 250, 224, 0.96)"
            stroke="#d97706"
            strokeWidth="5"
          />
          <text x="470" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#92400e">
            👀 GELISAH KARENA MEMBANDINGKAN STANDAR ORANG LAIN
          </text>
          <text x="470" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#1e293b">
            Sering kali kita merasa kurang bukan karena kebutuhan belum terpenuhi,
          </text>
          <text x="470" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#dc2626">
            melainkan karena mata tak henti melirik pencapaian orang lain.
          </text>
        </g>
      </svg>

      {/* Protagonist Standing on Sidewalk (Feet at 1125 + 440 = 1565 on the grey sidewalk) */}
      <div style={{ position: "absolute", left: 240, top: 1125 }}>
        <DedaunCharacter
          role="perantau"
          action="shocked"
          facing="right"
          scale={0.62}
        />
      </div>

      {/* Foreground Real-Life Proportional Luxury Red Sedan Driving Forward (470px wide × 175px tall) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform={`translate(${carX}, 1545)`}>
          {/* Car Ground Shadow */}
          <ellipse cx="245" cy="195" rx="235" ry="18" fill="rgba(15, 23, 42, 0.45)" />
          {/* Main Luxury Sedan Body (Proportional 470px length) */}
          <path
            d="M 20 105 L 85 105 L 145 28 L 345 28 L 405 105 L 470 105 C 482 105 488 115 488 128 L 488 175 L 12 175 L 12 118 C 12 110 15 105 20 105 Z"
            fill="#dc2626"
            stroke="#0f172a"
            strokeWidth="6"
          />
          {/* Rear & Front Cabin Windows */}
          <path d="M 155 40 L 240 40 L 240 98 L 105 98 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
          <path d="M 255 40 L 335 40 L 385 98 L 255 98 Z" fill="#0ea5e9" stroke="#0f172a" strokeWidth="4" />
          {/* Side Door Line & Chrome Handle */}
          <line x1="248" y1="40" x2="248" y2="168" stroke="#0f172a" strokeWidth="4" />
          <rect x="262" y="116" width="28" height="8" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
          {/* Front LED Headlight on Right (Forward Direction) */}
          <rect x="466" y="118" width="22" height="24" rx="6" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
          <polygon points="488,130 610,95 610,168" fill="#fef08a" opacity="0.32" />
          {/* Rear Taillight on Left */}
          <rect x="10" y="118" width="16" height="24" rx="4" fill="#f87171" stroke="#0f172a" strokeWidth="3" />
          {/* Proportional 42px Radius Alloy Wheels Rotating Forward */}
          <g transform={`translate(115, 175) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="42" fill="#0f172a" stroke="#cbd5e1" strokeWidth="6" />
            <circle cx="0" cy="0" r="24" fill="#475569" stroke="#e2e8f0" strokeWidth="3" />
            <line x1="-24" y1="0" x2="24" y2="0" stroke="#e2e8f0" strokeWidth="4" />
            <line x1="0" y1="-24" x2="0" y2="24" stroke="#e2e8f0" strokeWidth="4" />
          </g>
          <g transform={`translate(385, 175) rotate(${wheelRot})`}>
            <circle cx="0" cy="0" r="42" fill="#0f172a" stroke="#cbd5e1" strokeWidth="6" />
            <circle cx="0" cy="0" r="24" fill="#475569" stroke="#e2e8f0" strokeWidth="3" />
            <line x1="-24" y1="0" x2="24" y2="0" stroke="#e2e8f0" strokeWidth="4" />
            <line x1="0" y1="-24" x2="0" y2="24" stroke="#e2e8f0" strokeWidth="4" />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (420 - 815f | 395f): TARGET TERCAPAI TAPI MERASA TERTINGGAL DI LAYAR PONSEL
// ============================================================================
const Scene2TargetTercapaiTapiMerasaTertinggal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  const floatFeed = Math.sin(frame * 0.14) * 6;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Room Wall & Window */}
        <rect x="0" y="0" width="1080" height="1620" fill="#1e293b" />
        <rect x="0" y="1620" width="1080" height="300" fill="#334155" stroke="#0f172a" strokeWidth="6" />

        {/* Giant Floating Social Media Comparison Feeds */}
        <g transform={`translate(75, ${450 + floatFeed}) scale(${cardPop})`}>
          <rect x="0" y="0" width="440" height="230" rx="22" fill="#0f172a" stroke="#38bdf8" strokeWidth="5" />
          <text x="220" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#38bdf8">
            📱 UNGGAHAN TEMAN SEBAYA #1
          </text>
          <rect x="35" y="70" width="370" height="90" rx="14" fill="#1e3a8a" />
          <text x="220" y="122" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fef08a">
            &quot;Alhamdulillah Beli Rumah ke-2! 🏡✨&quot;
          </text>
          <text x="220" y="198" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#fca5a5">
            ❤️ 4.820 Suka • Membuat Hati Langsung Ciut
          </text>
        </g>

        <g transform={`translate(565, ${450 - floatFeed}) scale(${cardPop})`}>
          <rect x="0" y="0" width="440" height="230" rx="22" fill="#0f172a" stroke="#f43f5e" strokeWidth="5" />
          <text x="220" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#fb7185">
            📱 UNGGAHAN TEMAN SEBAYA #2
          </text>
          <rect x="35" y="70" width="370" height="90" rx="14" fill="#881337" />
          <text x="220" y="122" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fef08a">
            &quot;Promosi Direktur di Usia Muda! 🚀&quot;
          </text>
          <text x="220" y="198" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#fca5a5">
            &quot;Kok pencapaianku kelihatan kecil banget ya...&quot;
          </text>
        </g>

        {/* Top Info Container Rendered in Foreground Layer (Y=168..375) */}
        <g transform={`translate(70, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="940"
            height="195"
            rx="24"
            fill="rgba(254, 250, 224, 0.96)"
            stroke="#ef4444"
            strokeWidth="5"
          />
          <text x="470" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="23" fontWeight="900" fill="#b91c1c">
            📱 LUPA MERAYAKAN PENCAPAIAN SENDIRI KARENA LAYAR PONSEL
          </text>
          <text x="470" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#1e293b">
            Saat satu target yang dulu kita doakan akhirnya tercapai,
          </text>
          <text x="470" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#dc2626">
            kita langsung merasa tertinggal hanya karena melihat sorotan hidup orang lain.
          </text>
        </g>
        {/* Office Chair Backrest Behind Protagonist */}
        <rect
          x="465"
          y="1285"
          width="150"
          height="165"
          rx="22"
          fill="#0f172a"
          stroke="#475569"
          strokeWidth="5"
        />
      </svg>

      {/* Protagonist Sitting on Chair BEHIND Desk (top: 1110 so 100% of legs are hidden below tabletop Y=1435, and torso/chest/head are above!) */}
      <div style={{ position: "absolute", left: 410, top: 1110 }}>
        <DedaunCharacter
          role="sarjana"
          action="shocked"
          facing="right"
          scale={0.72}
        />
      </div>

      {/* FOREGROUND DESK WITH OWN TROPHY IGNORED & GLOWING SMARTPHONE (Rendered AFTER DedaunCharacter with Front Modesty Panel) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(180, 1435)">
          <rect x="28" y="30" width="664" height="185" fill="#92400e" stroke="#0f172a" strokeWidth="5" />
          <rect x="56" y="54" width="608" height="135" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          <rect x="20" y="30" width="28" height="225" fill="#451a03" stroke="#0f172a" strokeWidth="5" />
          <rect x="672" y="30" width="28" height="225" fill="#451a03" stroke="#0f172a" strokeWidth="5" />
          <rect x="0" y="0" width="720" height="32" rx="8" fill="#b45309" stroke="#0f172a" strokeWidth="5" />

          {/* Protagonist's Own Trophy & Certificate on Left of Desk (Ignored!) */}
          <g transform="translate(95, -95)">
            <rect x="0" y="65" width="70" height="30" rx="4" fill="#1e293b" stroke="#0f172a" strokeWidth="3.5" />
            <path d="M 10 0 L 60 0 L 50 50 L 20 50 Z" fill="#facc15" stroke="#0f172a" strokeWidth="4" />
            <rect x="28" y="50" width="14" height="15" fill="#eab308" stroke="#0f172a" strokeWidth="3" />
            <rect x="-45" y="-52" width="190" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
            <text x="50" y="-26" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="900" fill="#15803d">
              TARGETMU TERCAPAI!
            </text>
          </g>

          {/* Glowing Smartphone on Right of Desk */}
          <rect x="485" y="-22" width="85" height="22" rx="6" fill="#38bdf8" stroke="#ffffff" strokeWidth="3.5" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (815 - 1205f | 390f): JEBAKAN "PUNYA SATU INGIN DUA" TANPA GARIS AKHIR
// ============================================================================
const Scene3TanggaAmbisiTanpaUjung: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  // Finish line keeps moving further away as protagonist climbs
  const flagShift = interpolate(frame, [0, 390], [0, 140]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#31102f", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="endlessChaseSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="55%" stopColor="#4c1d95" />
            <stop offset="100%" stopColor="#831843" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1660" fill="url(#endlessChaseSky)" />

        {/* Ascending Steps of Never-Ending Desires ("Punya 1 Ingin 2, Punya 2 Ingin 5") */}
        {[
          { x: 60, y: 1480, w: 230, h: 180, label: "PUNYA 1", sub: "Ingin Punya 2" },
          { x: 290, y: 1320, w: 230, h: 340, label: "PUNYA 2", sub: "Ingin Punya 5" },
          { x: 520, y: 1160, w: 230, h: 500, label: "PUNYA 5", sub: "Masih Kurang!" },
          { x: 750, y: 1000, w: 270, h: 660, label: "PUNYA 10+", sub: "Tetap Gelisah!" },
        ].map((st, idx) => (
          <g key={`step-${idx}`} transform={`translate(${st.x}, ${st.y})`}>
            <rect
              x="0"
              y="0"
              width={st.w}
              height={st.h}
              fill={idx % 2 === 0 ? "#334155" : "#475569"}
              stroke="#0f172a"
              strokeWidth="6"
            />
            <rect x="18" y="24" width={st.w - 36} height="82" rx="12" fill="#0f172a" stroke="#facc15" strokeWidth="3.5" />
            <text x={st.w / 2} y="58" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#facc15">
              {st.label}
            </text>
            <text x={st.w / 2} y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#fca5a5">
              {st.sub}
            </text>
          </g>
        ))}

        {/* Moving Finish Line Flagpole That Keeps Receding Away */}
        <g transform={`translate(${790 + flagShift}, 720)`}>
          <line x1="0" y1="0" x2="0" y2="280" stroke="#fef08a" strokeWidth="8" />
          <polygon points="0,0 165,38 0,76" fill="#ef4444" stroke="#fef08a" strokeWidth="4" />
          <text x="72" y="45" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#ffffff">
            GARIS AKHIR?
          </text>
        </g>

        {/* Compact Floor at Bottom (Y: 1660 to 1920) */}
        <rect x="0" y="1660" width="1080" height="260" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

        {/* Top Info Container Rendered in Foreground Layer (Y=168..375) */}
        <g transform={`translate(70, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="940"
            height="195"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#f59e0b"
            strokeWidth="5"
          />
          <text x="470" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#fde047">
            🏃‍♂️ SUDAH PUNYA SATU INGIN DUA: LOMBA TANPA GARIS AKHIR
          </text>
          <text x="470" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#ffffff">
            Jika kebahagiaan terus digantungkan pada angka dan perbandingan,
          </text>
          <text x="470" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fca5a5">
            maka sampai kapan pun hati tidak akan pernah merasa sampai.
          </text>
        </g>
      </svg>

      {/* Exhausted Protagonist Climbing the Endless Steps */}
      <div style={{ position: "absolute", left: 325, top: 925 }}>
        <DedaunCharacter
          role="pejabat"
          action="carry_walk"
          facing="right"
          scale={0.68}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1205 - 1550f | 345f): BERHENTI SEJENAK & BELAJAR DARI KESEDERHANAAN
// ============================================================================
const Scene4BerhentiSejenakDiTamanSore: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="warmPauseSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fdba74" />
            <stop offset="55%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        {/* Peaceful Golden-Afternoon Park Sky */}
        <rect x="0" y="0" width="1080" height="1500" fill="url(#warmPauseSky)" />
        <circle cx="820" cy="520" r="95" fill="#fde047" opacity="0.75" />

        {/* Shady Park Tree */}
        <g transform="translate(170, 680)">
          <rect x="-28" y="260" width="56" height="540" fill="#78350f" stroke="#1e293b" strokeWidth="6" />
          <circle cx="0" cy="190" r="150" fill="#15803d" stroke="#1e293b" strokeWidth="6" />
          <circle cx="-85" cy="240" r="110" fill="#166534" stroke="#1e293b" strokeWidth="6" />
          <circle cx="85" cy="240" r="110" fill="#16a34a" stroke="#1e293b" strokeWidth="6" />
        </g>

        {/* Wooden Park Bench in Background (Behind Characters so characters stand in front) */}
        <g transform="translate(480, 1340)">
          <rect x="0" y="0" width="460" height="28" rx="8" fill="#b45309" stroke="#1e293b" strokeWidth="5" />
          <rect x="0" y="38" width="460" height="28" rx="8" fill="#b45309" stroke="#1e293b" strokeWidth="5" />
          <rect x="-15" y="76" width="490" height="28" rx="8" fill="#92400e" stroke="#1e293b" strokeWidth="5" />
          <rect x="35" y="104" width="24" height="110" fill="#1e293b" />
          <rect x="400" y="104" width="24" height="110" fill="#1e293b" />
        </g>

        {/* Warm Dialogue Card from Humble Elderly Couple */}
        <g transform={`translate(340, 780) scale(${cardPop})`}>
          <rect x="0" y="0" width="660" height="135" rx="26" fill="#fffbeb" stroke="#d97706" strokeWidth="5" />
          <text x="330" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#92400e">
            &quot;Tenang itu bukan saat punya segalanya, Nak...&quot;
          </text>
          <text x="330" y="96" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#15803d">
            &quot;Tapi saat hati tahu kapan harus berkata cukup.&quot; 🌿
          </text>
        </g>

        {/* Park Path & Compact Floor at Bottom (Y: 1620 to 1920) */}
        <rect x="0" y="1480" width="1080" height="140" fill="#86efac" stroke="#1e293b" strokeWidth="5" />
        <rect x="0" y="1620" width="1080" height="300" fill="#cbd5e1" stroke="#1e293b" strokeWidth="6" />

        {/* Top Info Container Rendered in Foreground Layer (Y=168..375) */}
        <g transform={`translate(70, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="940"
            height="195"
            rx="24"
            fill="rgba(254, 250, 224, 0.96)"
            stroke="#15803d"
            strokeWidth="5"
          />
          <text x="470" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#166534">
            🍂 KEBERANIAN UNTUK BERHENTI SEJENAK
          </text>
          <text x="470" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#1e293b">
            Ketenangan tidak ditemukan dengan terus berlari mengejar semua hal,
          </text>
          <text x="470" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#b45309">
            melainkan saat kita berani berhenti sejenak dan menoleh pada rasa syukur.
          </text>
        </g>
      </svg>

      {/* Protagonist Pausing & Listening to the Content Elderly Couple */}
      <div style={{ position: "absolute", left: 175, top: 1135 }}>
        <DedaunCharacter
          role="perantau"
          action="idle"
          facing="right"
          scale={0.68}
        />
      </div>
      <div style={{ position: "absolute", left: 535, top: 1140 }}>
        <DedaunCharacter
          role="pedagang_martabak"
          action="laugh"
          facing="left"
          scale={0.66}
        />
      </div>
      <div style={{ position: "absolute", left: 735, top: 1150 }}>
        <DedaunCharacter
          role="nenek"
          action="laugh"
          facing="left"
          scale={0.64}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1550 - 1960f | 410f): MENSYUKURI APA YANG SUDAH ADA DI GENGGAMAN HARI INI
// ============================================================================
const Scene5MensyukuriYangAdaDiGenggaman: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  const steamWave = (frame * 1.8) % 50;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Warm Home Dining Room Interior */}
        <rect x="0" y="0" width="1080" height="1620" fill="#fde68a" />
        <rect x="0" y="1280" width="1080" height="340" fill="#fcd34d" stroke="#78350f" strokeWidth="5" />
        <rect x="0" y="1620" width="1080" height="300" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Warm Hanging Lamp */}
        <g transform="translate(540, 390)">
          <line x1="0" y1="0" x2="0" y2="120" stroke="#1e293b" strokeWidth="6" />
          <polygon points="-75,120 75,120 45,70 -45,70" fill="#d97706" stroke="#1e293b" strokeWidth="5" />
          <circle cx="0" cy="160" r="280" fill="#fef08a" opacity="0.28" />
        </g>

        {/* Three Gratitude Pillars Floating Warmly Above the Family */}
        <g transform={`translate(65, 560) scale(${cardPop})`}>
          <rect x="0" y="0" width="295" height="145" rx="20" fill="#dcfce7" stroke="#15803d" strokeWidth="4.5" />
          <text x="147" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#166534">
            💪 TUBUH SEHAT
          </text>
          <text x="147" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#15803d">
            Bisa Bernapas &amp; Bangun
          </text>
          <text x="147" y="118" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#166534">
            Tanpa Rasa Sakit
          </text>
        </g>

        <g transform={`translate(392, 560) scale(${cardPop})`}>
          <rect x="0" y="0" width="295" height="145" rx="20" fill="#fef9c3" stroke="#ca8a04" strokeWidth="4.5" />
          <text x="147" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#854d0e">
            🏠 ATAP BERTEDUH
          </text>
          <text x="147" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#a16207">
            Tempat Pulang yang Aman
          </text>
          <text x="147" y="118" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#854d0e">
            dari Panas &amp; Hujan
          </text>
        </g>

        <g transform={`translate(720, 560) scale(${cardPop})`}>
          <rect x="0" y="0" width="295" height="145" rx="20" fill="#ffedd5" stroke="#ea580c" strokeWidth="4.5" />
          <text x="147" y="52" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#9a3412">
            🍲 HIDANGAN HANGAT
          </text>
          <text x="147" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="800" fill="#c2410c">
            Dikelilingi Keluarga yang
          </text>
          <text x="147" y="118" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#9a3412">
            Saling Menyayangi
          </text>
        </g>

        {/* Top Info Container Rendered in Foreground Layer (Y=168..375) */}
        <g transform={`translate(70, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="940"
            height="195"
            rx="24"
            fill="rgba(254, 250, 224, 0.96)"
            stroke="#d97706"
            strokeWidth="5"
          />
          <text x="470" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="23" fontWeight="900" fill="#92400e">
            🤲 MENATAP APA YANG SUDAH ADA DI GENGGAMAN HARI INI
          </text>
          <text x="470" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#1e293b">
            Saat bisingnya perbandingan dimatikan, kita tersadar:
          </text>
          <text x="470" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#15803d">
            betapa banyak doa masa lalu yang sebenarnya sedang kita hidupi sekarang.
          </text>
        </g>
        {/* Wooden Dining Chair Backrests Behind the Seated Family */}
        {[280, 510, 725].map((cx, idx) => (
          <g key={`chair-${idx}`} transform={`translate(${cx}, 1300)`}>
            <rect
              x="0"
              y="0"
              width="135"
              height="145"
              rx="14"
              fill="#78350f"
              stroke="#1e293b"
              strokeWidth="5"
            />
            <rect
              x="16"
              y="18"
              width="103"
              height="42"
              rx="6"
              fill="#92400e"
              stroke="#1e293b"
              strokeWidth="3.5"
            />
          </g>
        ))}
      </svg>

      {/* Family Sitting on Chairs BEHIND the Dining Table (top: 1110 so 100% of legs are hidden below tabletop Y=1435, and torso/chest/head are above!) */}
      <div style={{ position: "absolute", left: 220, top: 1110 }}>
        <DedaunCharacter
          role="tuan_rumah"
          action="proud"
          facing="right"
          scale={0.72}
        />
      </div>
      <div style={{ position: "absolute", left: 455, top: 1135 }}>
        <DedaunCharacter
          role="murid"
          action="laugh"
          facing="right"
          scale={0.62}
        />
      </div>
      <div style={{ position: "absolute", left: 665, top: 1110 }}>
        <DedaunCharacter
          role="istri_pekerja"
          action="laugh"
          facing="left"
          scale={0.72}
        />
      </div>

      {/* FOREGROUND DINING TABLE WITH WARM MEAL & PHONE TURNED OFF (Rendered AFTER DedaunCharacter with Front Modesty Panel) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(160, 1435)">
          <rect x="28" y="30" width="704" height="185" fill="#92400e" stroke="#1e293b" strokeWidth="5" />
          <rect x="56" y="54" width="648" height="135" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          <rect x="20" y="30" width="28" height="225" fill="#451a03" stroke="#1e293b" strokeWidth="5" />
          <rect x="712" y="30" width="28" height="225" fill="#451a03" stroke="#1e293b" strokeWidth="5" />
          <rect x="0" y="0" width="760" height="32" rx="8" fill="#b45309" stroke="#1e293b" strokeWidth="5" />

          {/* Steaming Bowl of Warm Food */}
          <path d="M 330 0 C 330 -55, 430 -55, 430 0 Z" fill="#ffffff" stroke="#1e293b" strokeWidth="4.5" />
          <path
            d={`M 365 ${-55 - steamWave} Q 355 ${-75 - steamWave} 375 ${-92 - steamWave}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            opacity={1 - steamWave / 50}
          />
          <path
            d={`M 395 ${-50 - steamWave} Q 405 ${-70 - steamWave} 385 ${-88 - steamWave}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            opacity={1 - steamWave / 50}
          />

          {/* Smartphone Placed Face-Down on Table */}
          <rect x="135" y="-14" width="82" height="14" rx="5" fill="#334155" stroke="#1e293b" strokeWidth="3.5" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1960 - 2405f | 445f): PENUTUP — KATA "CUKUP" ADALAH TITIK TERTINGGI KEKAYAAN HATI
// ============================================================================
const Scene6PenutupKekayaanHatiYangCukup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  const sunGlow = 1 + Math.sin(frame * 0.1) * 0.04;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="cukupMorningSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#dcfce7" />
          </linearGradient>
        </defs>

        {/* Serene Morning Sunrise Sky */}
        <rect x="0" y="0" width="1080" height="1620" fill="url(#cukupMorningSky)" />

        {/* Warm Golden Sun */}
        <g transform={`translate(540, 560) scale(${sunGlow})`}>
          <circle cx="0" cy="0" r="150" fill="#fde047" opacity="0.35" />
          <circle cx="0" cy="0" r="102" fill="#facc15" opacity="0.78" />
        </g>

        {/* Rolling Green Hills */}
        <path d="M 0 1320 Q 280 1150 560 1280 T 1080 1220 L 1080 1540 L 0 1540 Z" fill="#86efac" />
        <path d="M 0 1400 Q 380 1270 760 1370 T 1080 1330 L 1080 1540 L 0 1540 Z" fill="#4ade80" />

        {/* Wooden Terrace Railing Along the Back Edge of the Cream Terrace (Y=1360..1540) */}
        <g transform="translate(0, 1360)">
          <rect x="0" y="0" width="1080" height="22" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          {[60, 180, 300, 420, 540, 660, 780, 900, 1020].map((rx) => (
            <rect key={rx} x={rx} y="22" width="18" height="158" fill="#92400e" stroke="#1e293b" strokeWidth="3" />
          ))}
        </g>

        {/* Cream Wooden Terrace Floor (Y: 1540 to 1920) Where the Family Stands in Front of the Railing */}
        <rect x="0" y="1540" width="1080" height="380" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Top Closing Reflection Card Rendered in Foreground Layer (Y=168..415) */}
        <g transform={`translate(60, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="960"
            height="240"
            rx="28"
            fill="rgba(254, 250, 224, 0.97)"
            stroke="#15803d"
            strokeWidth="6"
          />
          <text x="480" y="56" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#166534">
            🌾 SENI BELAJAR BERKATA &quot;CUKUP&quot;
          </text>
          <text x="480" y="110" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="800" fill="#1e293b">
            &quot;Orang yang paling kaya bukanlah yang memiliki segalanya,&quot;
          </text>
          <text x="480" y="156" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#b45309">
            &quot;melainkan yang hatinya merasa cukup dan bersyukur&quot;
          </text>
          <text x="480" y="202" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="25" fontWeight="900" fill="#15803d">
            &quot;atas apa yang ada di genggamannya hari ini.&quot; 🤍
          </text>
        </g>
      </svg>

      {/* Family Standing SQUARELY ON THE CREAM TERRACE FLOOR (Feet at 1215 + 440 = 1655 inside Y=1540..1920) in Front of the Railing */}
      <div style={{ position: "absolute", left: 255, top: 1215 }}>
        <DedaunCharacter
          role="tuan_rumah"
          action="laugh"
          facing="right"
          scale={0.68}
        />
      </div>
      <div style={{ position: "absolute", left: 465, top: 1225 }}>
        <DedaunCharacter
          role="murid"
          action="laugh"
          facing="right"
          scale={0.58}
        />
      </div>
      <div style={{ position: "absolute", left: 645, top: 1215 }}>
        <DedaunCharacter
          role="istri_pekerja"
          action="laugh"
          facing="left"
          scale={0.66}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: SENI BELAJAR BERKATA "CUKUP" (DEDAUN STYLE)
// ============================================================================
export const SeniBerkataCukupExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
      <Audio src={staticFile("audio/seni_berkata_cukup_narasi.mp3")} />

      <CoverBadge
        label="REFLEKSI KEHIDUPAN"
        title="SENI BELAJAR BERKATA CUKUP"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark preset="negeri_dongeng" />

      <Series>
        <Series.Sequence durationInFrames={420}>
          <Scene1GelisahMembandingkanDiri />
        </Series.Sequence>
        <Series.Sequence durationInFrames={395}>
          <Scene2TargetTercapaiTapiMerasaTertinggal />
        </Series.Sequence>
        <Series.Sequence durationInFrames={390}>
          <Scene3TanggaAmbisiTanpaUjung />
        </Series.Sequence>
        <Series.Sequence durationInFrames={345}>
          <Scene4BerhentiSejenakDiTamanSore />
        </Series.Sequence>
        <Series.Sequence durationInFrames={410}>
          <Scene5MensyukuriYangAdaDiGenggaman />
        </Series.Sequence>
        <Series.Sequence durationInFrames={445}>
          <Scene6PenutupKekayaanHatiYangCukup />
        </Series.Sequence>
      </Series>

      <DedaunSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
