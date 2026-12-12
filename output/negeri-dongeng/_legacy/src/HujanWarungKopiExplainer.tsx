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
import subtitlesData from "../content/hujan-warung-kopi/subtitles.json";

export const DURATION_IN_FRAMES = 2183; // 71.56s @ 30 FPS
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// REUSABLE COMPONENT: FALLING RAIN STREAKS & PUDDLE RIPPLES
// ============================================================================
const RainOverlay: React.FC<{ count?: number; opacity?: number }> = ({
  count = 26,
  opacity = 0.65,
}) => {
  const frame = useCurrentFrame();
  const rainFall = (frame * 22) % 900;

  return (
    <g opacity={opacity}>
      {Array.from({ length: count }).map((_, i) => {
        const rx = 45 + ((i * 43) % 1000);
        const ry = 420 + ((rainFall + i * 73) % 1220);
        return (
          <line
            key={`raindrop-${i}`}
            x1={rx}
            y1={ry}
            x2={rx - 14}
            y2={ry + 42}
            stroke="#bae6fd"
            strokeWidth="3"
            strokeLinecap="round"
          />
        );
      })}
      {/* Puddle Ripples on Wet Asphalt */}
      {[180, 420, 680, 910].map((px, idx) => {
        const rScale = ((frame * 0.06 + idx * 0.4) % 1);
        return (
          <ellipse
            key={`puddle-${idx}`}
            cx={px}
            cy={1760 + (idx % 2) * 45}
            rx={18 + rScale * 42}
            ry={5 + rScale * 10}
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="2.5"
            opacity={1 - rScale}
          />
        );
      })}
    </g>
  );
};

// ============================================================================
// SCENE 1 (0 - 390f | 390f): JAM PULANG KERJA & HUJAN DERAS TIBA-TIBA TURUN
// ============================================================================
const Scene1HujanDerasJamPulangKerja: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  // Motorcyclist riding forward (left-to-right) pulling over toward roadside warung
  const motorX = interpolate(frame, [0, 390], [60, 460], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="rainyDuskSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        {/* Darkening Afternoon Rainy Sky */}
        <rect x="0" y="0" width="1080" height="1500" fill="url(#rainyDuskSky)" />

        {/* Heavy Rain Clouds Overhead */}
        <g fill="#334155" opacity="0.9">
          <ellipse cx="220" cy="460" rx="165" ry="52" />
          <ellipse cx="540" cy="445" rx="195" ry="58" />
          <ellipse cx="860" cy="465" rx="165" ry="52" />
        </g>

        {/* City Office Buildings & Shophouses Along the Street */}
        <g transform="translate(40, 680)">
          <rect x="0" y="120" width="180" height="680" fill="#334155" stroke="#0f172a" strokeWidth="5" />
          <rect x="200" y="40" width="220" height="760" fill="#475569" stroke="#0f172a" strokeWidth="5" />
          {[90, 180, 270, 360, 450].map((wy) => (
            <g key={`win-${wy}`}>
              <rect x="235" y={wy} width="55" height="52" rx="4" fill="#fef08a" opacity="0.8" />
              <rect x="325" y={wy} width="55" height="52" rx="4" fill="#bae6fd" opacity="0.6" />
            </g>
          ))}
        </g>

        {/* Street Lamp Glowing Warm Yellow */}
        <g transform="translate(530, 760)">
          <rect x="-8" y="0" width="16" height="720" fill="#0f172a" />
          <path d="M 0 0 Q 45 -35 90 -10" fill="none" stroke="#0f172a" strokeWidth="12" />
          <circle cx="90" cy="-5" r="24" fill="#fef08a" />
          <polygon points="90,-5 -40,720 220,720" fill="#fef08a" opacity="0.12" />
        </g>

        {/* Roadside Warung Kopi Tenda Biru on the Right Sidewalk */}
        <g transform="translate(620, 1020)">
          {/* Warm Bulb Glow Under Tent */}
          <circle cx="210" cy="180" r="220" fill="#fde047" opacity="0.22" />
          {/* Tent Poles */}
          <rect x="20" y="110" width="14" height="360" fill="#78350f" stroke="#0f172a" strokeWidth="4" />
          <rect x="385" y="110" width="14" height="360" fill="#78350f" stroke="#0f172a" strokeWidth="4" />
          {/* Blue Tarpaulin Canopy Roof */}
          <polygon
            points="-15,120 210,10 435,120"
            fill="#0284c7"
            stroke="#0f172a"
            strokeWidth="6"
          />
          <rect x="-15" y="115" width="450" height="28" rx="6" fill="#f97316" stroke="#0f172a" strokeWidth="4" />
          <text x="210" y="135" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#ffffff">
            WARUNG KOPI &amp; GORENGAN HANGAT
          </text>
          {/* Hanging Yellow Bulb */}
          <line x1="210" y1="45" x2="210" y2="95" stroke="#0f172a" strokeWidth="4" />
          <circle cx="210" cy="105" r="16" fill="#fef08a" stroke="#f59e0b" strokeWidth="3" />
          {/* Warung Table/Counter Inside Tent (Behind Characters in Scene 1) */}
          <g transform="translate(20, 360)">
            <rect x="18" y="24" width="334" height="135" fill="#92400e" stroke="#0f172a" strokeWidth="4.5" />
            <rect x="36" y="42" width="298" height="95" rx="6" fill="#78350f" stroke="#451a03" strokeWidth="3.5" />
            <rect x="0" y="0" width="370" height="26" rx="6" fill="#b45309" stroke="#0f172a" strokeWidth="4.5" />
          </g>
        </g>

        {/* Sidewalk & Wet Asphalt Road at Bottom (Y: 1640 to 1920) */}
        <rect x="0" y="1480" width="1080" height="160" fill="#64748b" stroke="#0f172a" strokeWidth="5" />
        <rect x="0" y="1640" width="1080" height="280" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1775" x2="1080" y2="1775" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" opacity="0.7" />

        <RainOverlay count={30} opacity={0.75} />

        {/* Top Info Container Rendered in Foreground Layer (Y=170..375) */}
        <g transform={`translate(70, 170) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="940"
            height="195"
            rx="24"
            fill="rgba(15, 23, 42, 0.96)"
            stroke="#38bdf8"
            strokeWidth="5"
          />
          <text x="470" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#38bdf8">
            🌧️ SORE JAM PULANG KERJA: HUJAN DERAS TIBA-TIBA TURUN
          </text>
          <text x="470" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#ffffff">
            Saat semua orang berpacu dengan waktu di jalanan sore,
          </text>
          <text x="470" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#fde047">
            pengendara motor dan pejalan kaki terpaksa menepi mencari tempat berteduh.
          </text>
        </g>
      </svg>

      {/* Pedestrians & Ibu Warung Standing IN FRONT OF the Warung Counter */}
      <div style={{ position: "absolute", left: 665, top: 1120 }}>
        <DedaunCharacter
          role="ibu_warung"
          action="idle"
          facing="left"
          scale={0.68}
        />
      </div>
      <div style={{ position: "absolute", left: 825, top: 1130 }}>
        <DedaunCharacter
          role="sarjana"
          action="walk"
          facing="left"
          scale={0.66}
        />
      </div>

      {/* Motorcyclist Riding Forward (Left-to-Right) Pulling Over to Shelter */}
      <div style={{ position: "absolute", left: motorX, top: 1290 }}>
        <DedaunCharacter
          role="bapak_motor"
          action="walk"
          facing="right"
          scale={0.68}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (390 - 760f | 370f): BERTEDUH DI BAWAH TERPAL BIRU & BOHLAM KUNING HANGAT
// ============================================================================
const Scene2BerteduhDiTerpalBiru: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  const bulbGlow = 0.28 + Math.sin(frame * 0.12) * 0.05;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Cold Dark Rainy Street Outside vs Warm Golden Tent Inside */}
        <rect x="0" y="0" width="1080" height="1620" fill="#0f172a" />

        {/* Rain Falling Outside Left & Right Edges of Tent */}
        <RainOverlay count={28} opacity={0.7} />

        {/* Large Detailed Warung Kopi Tenda Biru Spanning the Scene (Y=450..1640) */}
        <g transform="translate(75, 450)">
          {/* Warm Golden Aura From Single Hanging Light Bulb */}
          <circle cx="465" cy="420" r="460" fill="#fde047" opacity={bulbGlow} />

          {/* Tent Bamboo/Steel Support Poles */}
          <rect x="25" y="180" width="24" height="990" fill="#78350f" stroke="#0f172a" strokeWidth="5" />
          <rect x="880" y="180" width="24" height="990" fill="#78350f" stroke="#0f172a" strokeWidth="5" />

          {/* Blue Tarpaulin Roof Canopy */}
          <polygon
            points="-25,190 465,10 955,190"
            fill="#0284c7"
            stroke="#0f172a"
            strokeWidth="7"
          />
          {/* Tarpaulin Scalloped Valance Banner */}
          <rect x="-25" y="180" width="980" height="48" rx="8" fill="#ea580c" stroke="#0f172a" strokeWidth="5" />
          <text x="465" y="212" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fef08a">
            ☕ WARUNG KOPI TENDA • KOPI HITAM, TEH MANIS &amp; GORENGAN PANAS
          </text>

          {/* Single Hanging Warm Yellow Light Bulb */}
          <line x1="465" y1="65" x2="465" y2="275" stroke="#0f172a" strokeWidth="5" />
          <polygon points="425,275 505,275 485,250 445,250" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4" />
          <circle cx="465" cy="295" r="24" fill="#fef08a" stroke="#f59e0b" strokeWidth="4" />

          {/* Hanging Strings of Instant Coffee Sachets (Renceng Kopi) */}
          {[160, 230, 710, 780].map((sx, sIdx) => (
            <g key={`sachet-col-${sIdx}`} transform={`translate(${sx}, 235)`}>
              {[0, 48, 96, 144, 192].map((sy) => (
                <rect
                  key={`s-${sy}`}
                  x="0"
                  y={sy}
                  width="44"
                  height="42"
                  rx="4"
                  fill={sIdx % 2 === 0 ? "#dc2626" : "#eab308"}
                  stroke="#0f172a"
                  strokeWidth="3"
                />
              ))}
            </g>
          ))}
        </g>

        {/* Compact Sidewalk & Street Floor at Bottom (Y: 1620 to 1920) */}
        <rect x="0" y="1620" width="1080" height="300" fill="#334155" stroke="#0f172a" strokeWidth="6" />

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
            💡 PENYELAMAT DI TENGAH HUJAN: SATU BOHLAM KUNING HANGAT
          </text>
          <text x="470" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#1e293b">
            Di bawah terpal biru sederhana di pinggir jalan,
          </text>
          <text x="470" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#b45309">
            orang-orang yang basah kuyup berkumpul menyelamatkan diri dari dinginnya hujan.
          </text>
        </g>
      </svg>

      {/* Ibu Warung & Drenched Commuters Sitting on Warung Bench Behind Counter (Raised to top: 1050 so torso, chest & head are above table) */}
      <div style={{ position: "absolute", left: 155, top: 1045 }}>
        <DedaunCharacter
          role="ibu_warung"
          action="idle"
          facing="right"
          scale={0.72}
        />
      </div>
      <div style={{ position: "absolute", left: 375, top: 1050 }}>
        <DedaunCharacter
          role="pekerja_harian"
          action="shocked"
          facing="right"
          scale={0.72}
        />
      </div>
      <div style={{ position: "absolute", left: 585, top: 1050 }}>
        <DedaunCharacter
          role="perantau"
          action="walk"
          facing="left"
          scale={0.72}
        />
      </div>
      <div style={{ position: "absolute", left: 775, top: 1055 }}>
        <DedaunCharacter
          role="sarjana"
          action="idle"
          facing="left"
          scale={0.70}
        />
      </div>

      {/* FOREGROUND WARUNG COUNTER & BENCH (Tabletop at Y=1435 so upper torso/arms/head are clearly visible above table) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(110, 1435)">
          {/* Solid Wooden Front Panel of Warung Table (Covers lower waist/legs down to floor) */}
          <rect x="28" y="30" width="804" height="185" fill="#92400e" stroke="#0f172a" strokeWidth="5" />
          <rect x="56" y="54" width="748" height="135" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          {/* Table Legs */}
          <rect x="20" y="30" width="28" height="225" fill="#451a03" stroke="#0f172a" strokeWidth="5" />
          <rect x="812" y="30" width="28" height="225" fill="#451a03" stroke="#0f172a" strokeWidth="5" />
          {/* Tabletop */}
          <rect x="0" y="0" width="860" height="32" rx="8" fill="#b45309" stroke="#0f172a" strokeWidth="5" />
          {/* Steaming Kettle (Ceret) & Glass Jars on Counter */}
          <ellipse cx="95" cy="-26" rx="38" ry="28" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4" />
          <rect x="295" y="-52" width="46" height="52" rx="6" fill="#fef3c7" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="355" y="-52" width="46" height="52" rx="6" fill="#fde047" stroke="#0f172a" strokeWidth="3.5" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (760 - 1110f | 350f): MENGGESER DUDUK & BERBAGI BANGKU KAYU SEMPIT
// ============================================================================
const Scene3BerbagiBangkuKayu: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  // Smooth animation of customers sliding slightly on the bench to welcome the newcomer
  const slideOffset = interpolate(frame, [15, 110], [0, -35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const newcomerX = interpolate(frame, [15, 120], [820, 685], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Warm Interior of Warung Kopi Tent with Rain Pouring Behind */}
        <rect x="0" y="0" width="1080" height="1620" fill="#1e293b" />
        <RainOverlay count={24} opacity={0.55} />

        {/* Blue Tent Roof & Warm Golden Light Cone */}
        <polygon points="0,580 540,410 1080,580" fill="#0284c7" stroke="#0f172a" strokeWidth="7" />
        <rect x="0" y="575" width="1080" height="42" fill="#ea580c" stroke="#0f172a" strokeWidth="5" />
        <circle cx="540" cy="860" r="480" fill="#fde047" opacity="0.22" />

        {/* Warm Speech Bubble Inviting Stranger to Sit */}
        <g transform={`translate(220, 740) scale(${cardPop})`}>
          <rect x="0" y="0" width="640" height="115" rx="26" fill="#fefce8" stroke="#d97706" strokeWidth="5" />
          <text x="320" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#92400e">
            &quot;Mari Mas, geser duduk sini biar nggak kena tempias hujan!&quot;
          </text>
          <text x="320" y="86" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="800" fill="#15803d">
            Orang Asing yang Tadinya Terburu-buru Kini Duduk Berdampingan 🤍
          </text>
        </g>

        {/* Compact Floor at Bottom (Y: 1620 to 1920) */}
        <rect x="0" y="1620" width="1080" height="300" fill="#334155" stroke="#0f172a" strokeWidth="6" />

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
            🪑 BERBAGI BANGKU KAYU SEMPIT DENGAN ORANG ASING
          </text>
          <text x="470" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#1e293b">
            Di ruang sempit itu, sekat sosial dan rasa asing perlahan mencair:
          </text>
          <text x="470" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#15803d">
            saling menggeser duduk agar semua kebagian tempat berteduh.
          </text>
        </g>
      </svg>

      {/* Strangers Sitting on Wooden Bench Behind the Table (Raised to top: 1045 so torso, chest & head are clearly visible above table) */}
      <div style={{ position: "absolute", left: 210 + slideOffset, top: 1045 }}>
        <DedaunCharacter
          role="pekerja_harian"
          action="proud"
          facing="right"
          scale={0.72}
        />
      </div>
      <div style={{ position: "absolute", left: 455 + slideOffset, top: 1045 }}>
        <DedaunCharacter
          role="sarjana"
          action="laugh"
          facing="right"
          scale={0.72}
        />
      </div>
      <div style={{ position: "absolute", left: newcomerX, top: 1045 }}>
        <DedaunCharacter
          role="perantau"
          action="laugh"
          facing="left"
          scale={0.72}
        />
      </div>

      {/* FOREGROUND WOODEN WARUNG TABLE (Tabletop at Y=1435 so upper torso/arms/head are clearly visible above table) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(130, 1435)">
          <rect x="28" y="30" width="764" height="185" fill="#92400e" stroke="#0f172a" strokeWidth="5" />
          <rect x="56" y="54" width="708" height="135" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          <rect x="20" y="30" width="28" height="225" fill="#451a03" stroke="#0f172a" strokeWidth="5" />
          <rect x="772" y="30" width="28" height="225" fill="#451a03" stroke="#0f172a" strokeWidth="5" />
          <rect x="0" y="0" width="820" height="32" rx="8" fill="#b45309" stroke="#0f172a" strokeWidth="5" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1110 - 1500f | 390f): KOPI HITAM PANAS, GORENGAN HANGAT & OBROLAN AKRAB
// ============================================================================
const Scene4KopiPanasDanGorengan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  const steamOffset = (frame * 1.8) % 52;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Cozy Golden-Lit Warung Kopi Interior */}
        <rect x="0" y="0" width="1080" height="1620" fill="#1e293b" />
        <RainOverlay count={22} opacity={0.45} />

        {/* Blue Tent Roof & Warm Golden Bulb Glow */}
        <polygon points="0,580 540,410 1080,580" fill="#0284c7" stroke="#0f172a" strokeWidth="7" />
        <rect x="0" y="575" width="1080" height="42" fill="#ea580c" stroke="#0f172a" strokeWidth="5" />
        <circle cx="540" cy="920" r="520" fill="#fde047" opacity="0.28" />

        {/* Warm Conversation Bubbles Melting Exhaustion */}
        <g transform={`translate(95, 720) scale(${cardPop})`}>
          <rect x="0" y="0" width="410" height="105" rx="22" fill="#ffffff" stroke="#1e293b" strokeWidth="4.5" />
          <text x="205" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#1e293b">
            &quot;Kopi hitam sama gorengannya masih panas!&quot;
          </text>
          <text x="205" y="76" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#b45309">
            Aroma Kopi &amp; Pisang Goreng Hangat ☕🍌
          </text>
        </g>

        <g transform={`translate(555, 720) scale(${cardPop})`}>
          <rect x="0" y="0" width="430" height="105" rx="22" fill="#fef9c3" stroke="#ca8a04" strokeWidth="4.5" />
          <text x="215" y="44" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#854d0e">
            &quot;Capek macet seharian langsung hilang ya!&quot;
          </text>
          <text x="215" y="76" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="700" fill="#15803d">
            Tawa Hangat Bersama Orang Baru 😊
          </text>
        </g>

        {/* Compact Floor at Bottom (Y: 1620 to 1920) */}
        <rect x="0" y="1620" width="1080" height="300" fill="#334155" stroke="#0f172a" strokeWidth="6" />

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
            ☕ UAP KOPI HITAM, GORENGAN HANGAT &amp; TAWA YANG LURUH
          </text>
          <text x="470" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#1e293b">
            Obrolan ringan mengalir begitu saja diiringi suara rintik hujan,
          </text>
          <text x="470" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#15803d">
            membuat rasa lelah seharian luruh dalam kehangatan sederhana.
          </text>
        </g>
      </svg>

      {/* Ibu Warung & Laughing Customers Sitting on Bench Behind the Table (Raised to top: 1045) */}
      <div style={{ position: "absolute", left: 135, top: 1045 }}>
        <DedaunCharacter
          role="ibu_warung"
          action="laugh"
          facing="right"
          scale={0.72}
        />
      </div>
      <div style={{ position: "absolute", left: 365, top: 1045 }}>
        <DedaunCharacter
          role="pekerja_harian"
          action="laugh"
          facing="right"
          scale={0.72}
        />
      </div>
      <div style={{ position: "absolute", left: 575, top: 1045 }}>
        <DedaunCharacter
          role="sarjana"
          action="laugh"
          facing="left"
          scale={0.72}
        />
      </div>
      <div style={{ position: "absolute", left: 775, top: 1045 }}>
        <DedaunCharacter
          role="perantau"
          action="laugh"
          facing="left"
          scale={0.72}
        />
      </div>

      {/* FOREGROUND WARUNG TABLE WITH STEAMING COFFEE GLASSES & GORENGAN PLATE */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(100, 1435)">
          <rect x="28" y="30" width="824" height="185" fill="#92400e" stroke="#0f172a" strokeWidth="5" />
          <rect x="56" y="54" width="768" height="135" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          <rect x="20" y="30" width="28" height="225" fill="#451a03" stroke="#0f172a" strokeWidth="5" />
          <rect x="832" y="30" width="28" height="225" fill="#451a03" stroke="#0f172a" strokeWidth="5" />
          <rect x="0" y="0" width="880" height="32" rx="8" fill="#b45309" stroke="#0f172a" strokeWidth="5" />

          {/* Plate of Hot Gorengan in Center */}
          <ellipse cx="440" cy="-6" rx="78" ry="18" fill="#ffffff" stroke="#0f172a" strokeWidth="4" />
          <ellipse cx="415" cy="-16" rx="28" ry="14" fill="#f59e0b" stroke="#0f172a" strokeWidth="3" />
          <ellipse cx="455" cy="-18" rx="30" ry="15" fill="#d97706" stroke="#0f172a" strokeWidth="3" />
          <ellipse cx="435" cy="-26" rx="26" ry="13" fill="#fbbf24" stroke="#0f172a" strokeWidth="3" />

          {/* 3 Steaming Glasses of Hot Black Coffee */}
          {[250, 560, 720].map((gx, gIdx) => (
            <g key={`coffee-${gIdx}`} transform={`translate(${gx}, -48)`}>
              <rect x="0" y="0" width="38" height="48" rx="6" fill="#290f02" stroke="#cbd5e1" strokeWidth="4" />
              <path
                d={`M 18 ${-8 - steamOffset} Q 8 ${-26 - steamOffset} 24 ${-42 - steamOffset}`}
                fill="none"
                stroke="#fde68a"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity={1 - steamOffset / 52}
              />
            </g>
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1500 - 1805f | 305f): HUJAN MEMAKSA BERHENTI SEJENAK DARI PERLOMBAAN HIDUP
// ============================================================================
const Scene5HujanMengajarkanBerhentiSejenak: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Poetic Wide View: Glowing Warung Tent as an Oasis of Warmth in the Rain */}
        <rect x="0" y="0" width="1080" height="1620" fill="#0f172a" />
        <RainOverlay count={24} opacity={0.5} />

        {/* Warm Golden Halo Around the Warung Tent */}
        <circle cx="540" cy="1120" r="520" fill="#facc15" opacity="0.2" />
        <circle cx="540" cy="1120" r="360" fill="#fde047" opacity="0.25" />

        {/* Warung Tent Structure */}
        <g transform="translate(110, 620)">
          <rect x="25" y="160" width="22" height="840" fill="#78350f" stroke="#0f172a" strokeWidth="5" />
          <rect x="813" y="160" width="22" height="840" fill="#78350f" stroke="#0f172a" strokeWidth="5" />
          <polygon points="-20,170 430,10 880,170" fill="#0284c7" stroke="#0f172a" strokeWidth="7" />
          <rect x="-20" y="162" width="900" height="40" rx="8" fill="#ea580c" stroke="#0f172a" strokeWidth="5" />
          <circle cx="430" cy="245" r="22" fill="#fef08a" stroke="#f59e0b" strokeWidth="4" />
        </g>

        {/* Reflective Quote Banner in Mid-Air */}
        <g transform={`translate(115, 440) scale(${cardPop})`}>
          <rect x="0" y="0" width="850" height="150" rx="24" fill="rgba(15, 23, 42, 0.92)" stroke="#fde047" strokeWidth="4.5" />
          <text x="425" y="56" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#fde047">
            🌧️ JEDA YANG TAK DIRENCANAKAN
          </text>
          <text x="425" y="104" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#ffffff">
            &quot;Kadang semesta menurunkan hujan agar kita berhenti berlari sejenak.&quot;
          </text>
        </g>

        {/* Compact Floor at Bottom (Y: 1620 to 1920) */}
        <rect x="0" y="1620" width="1080" height="300" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />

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
            🌿 BERHENTI SEJENAK DARI KERASNYA PERLOMBAAN HIDUP
          </text>
          <text x="470" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#1e293b">
            Hujan sore itu mengingatkan kita bahwa di balik kesibukan masing-masing,
          </text>
          <text x="470" y="148" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="900" fill="#b45309">
            sapaan tulus antar sesama manusia selalu menghangatkan hati.
          </text>
        </g>
      </svg>

      {/* Characters Sitting on Bench Behind the Foreground Warung Table (Raised to top: 1045) */}
      <div style={{ position: "absolute", left: 195, top: 1045 }}>
        <DedaunCharacter
          role="ibu_warung"
          action="proud"
          facing="right"
          scale={0.72}
        />
      </div>
      <div style={{ position: "absolute", left: 435, top: 1045 }}>
        <DedaunCharacter
          role="pekerja_harian"
          action="proud"
          facing="right"
          scale={0.72}
        />
      </div>
      <div style={{ position: "absolute", left: 665, top: 1045 }}>
        <DedaunCharacter
          role="perantau"
          action="proud"
          facing="left"
          scale={0.72}
        />
      </div>

      {/* Foreground Warung Table Rendered AFTER DedaunCharacter with Front Modesty Panel */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
      >
        <g transform="translate(140, 1435)">
          <rect x="28" y="30" width="744" height="185" fill="#92400e" stroke="#0f172a" strokeWidth="5" />
          <rect x="56" y="54" width="688" height="135" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          <rect x="20" y="30" width="28" height="225" fill="#451a03" stroke="#0f172a" strokeWidth="5" />
          <rect x="752" y="30" width="28" height="225" fill="#451a03" stroke="#0f172a" strokeWidth="5" />
          <rect x="0" y="0" width="800" height="32" rx="8" fill="#b45309" stroke="#0f172a" strokeWidth="5" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1805 - 2183f | 378f): HUJAN REDA & MELANJUTKAN PERJALANAN DENGAN HATI HANGAT
// ============================================================================
const Scene6HujanRedaHatiHangat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14 } });
  // Motorcyclist riding forward (left-to-right) continuing journey home after rain clears
  const motorX = interpolate(frame, [20, 360], [420, 760], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e1b4b", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="afterRainSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="55%" stopColor="#312e81" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>

        {/* Clearing Evening Sky After the Rain */}
        <rect x="0" y="0" width="1080" height="1500" fill="url(#afterRainSky)" />

        {/* Crescent Moon & Twinkling Stars Appearing After Rain */}
        <circle cx="840" cy="520" r="46" fill="#fef08a" />
        <circle cx="860" cy="505" r="38" fill="#1e1b4b" />
        <circle cx="240" cy="510" r="5" fill="#ffffff" />
        <circle cx="480" cy="480" r="4" fill="#ffffff" />
        <circle cx="670" cy="530" r="5" fill="#ffffff" />

        {/* Roadside Warung Kopi Tenda on the Left Waving Goodbye (Table is BEHIND characters in Scene 6) */}
        <g transform="translate(60, 980)">
          <circle cx="210" cy="180" r="210" fill="#fde047" opacity="0.24" />
          <rect x="20" y="110" width="16" height="400" fill="#78350f" stroke="#0f172a" strokeWidth="4" />
          <rect x="385" y="110" width="16" height="400" fill="#78350f" stroke="#0f172a" strokeWidth="4" />
          <polygon points="-15,120 210,10 435,120" fill="#0284c7" stroke="#0f172a" strokeWidth="6" />
          <rect x="-15" y="115" width="450" height="28" rx="6" fill="#f97316" stroke="#0f172a" strokeWidth="4" />
          <circle cx="210" cy="100" r="16" fill="#fef08a" stroke="#f59e0b" strokeWidth="3" />
          {/* Warung Table/Counter Inside Tent (Rendered Behind Characters) */}
          <g transform="translate(20, 380)">
            <rect x="18" y="24" width="334" height="135" fill="#92400e" stroke="#0f172a" strokeWidth="4.5" />
            <rect x="36" y="42" width="298" height="95" rx="6" fill="#78350f" stroke="#451a03" strokeWidth="3.5" />
            <rect x="0" y="0" width="370" height="26" rx="6" fill="#b45309" stroke="#0f172a" strokeWidth="4.5" />
          </g>
        </g>

        {/* Wet Sidewalk & Freshly Washed Road at Bottom (Y: 1640 to 1920) */}
        <rect x="0" y="1480" width="1080" height="160" fill="#64748b" stroke="#0f172a" strokeWidth="5" />
        <rect x="0" y="1640" width="1080" height="280" fill="#1e293b" stroke="#0f172a" strokeWidth="6" />
        <line x1="0" y1="1775" x2="1080" y2="1775" stroke="#facc15" strokeWidth="5" strokeDasharray="44 32" />

        {/* Top Closing Reflection Card Rendered in Foreground Layer (Y=168..410) */}
        <g transform={`translate(65, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="950"
            height="235"
            rx="28"
            fill="rgba(254, 250, 224, 0.97)"
            stroke="#15803d"
            strokeWidth="6"
          />
          <text x="475" y="56" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#166534">
            🌈 SAAT HUJAN REDA: RASA HANGAT YANG TERTINGGAL DI DADA
          </text>
          <text x="475" y="110" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="800" fill="#1e293b">
            &quot;Masing-masing kembali melanjutkan perjalanan pulang,&quot;
          </text>
          <text x="475" y="154" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="23" fontWeight="900" fill="#b45309">
            &quot;membawa pengingat bahwa di tengah dinginnya dunia,&quot;
          </text>
          <text x="475" y="198" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#15803d">
            &quot;kebaikan sederhana selalu punya tempat untuk berbagi.&quot; 🤍
          </text>
        </g>
      </svg>

      {/* Ibu Warung & Customer Standing IN FRONT OF the Left Warung Counter */}
      <div style={{ position: "absolute", left: 135, top: 1125 }}>
        <DedaunCharacter
          role="ibu_warung"
          action="laugh"
          facing="right"
          scale={0.68}
        />
      </div>
      <div style={{ position: "absolute", left: 295, top: 1130 }}>
        <DedaunCharacter
          role="perantau"
          action="laugh"
          facing="right"
          scale={0.68}
        />
      </div>

      {/* Motorcyclist Continuing Journey Home Forward (Left-to-Right) */}
      <div style={{ position: "absolute", left: motorX, top: 1290 }}>
        <DedaunCharacter
          role="bapak_motor"
          action="walk"
          facing="right"
          scale={0.68}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: SUARA HUJAN & WARUNG KOPI PINGGIR JALAN (DEDAUN STYLE)
// ============================================================================
export const HujanWarungKopiExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
      <Audio src={staticFile("audio/hujan_warung_kopi_narasi.mp3")} />

      <CoverBadge
        label="KISAH KEHIDUPAN"
        title="SUARA HUJAN & WARUNG KOPI PINGGIR JALAN"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark preset="negeri_dongeng" />

      <Series>
        <Series.Sequence durationInFrames={390}>
          <Scene1HujanDerasJamPulangKerja />
        </Series.Sequence>
        <Series.Sequence durationInFrames={370}>
          <Scene2BerteduhDiTerpalBiru />
        </Series.Sequence>
        <Series.Sequence durationInFrames={350}>
          <Scene3BerbagiBangkuKayu />
        </Series.Sequence>
        <Series.Sequence durationInFrames={390}>
          <Scene4KopiPanasDanGorengan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={305}>
          <Scene5HujanMengajarkanBerhentiSejenak />
        </Series.Sequence>
        <Series.Sequence durationInFrames={378}>
          <Scene6HujanRedaHatiHangat />
        </Series.Sequence>
      </Series>

      <DedaunSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};
