import React from "react";
import { useCurrentFrame } from "remotion";

export interface OutroCTAProps {
  /** Label kategori atas (default: "KEAJAIBAN DUNIA") */
  categoryLabel?: string;
  /** Teks judul baris pertama (default: "BANGUNAN DUNIA") */
  headingWhite?: string;
  /** Teks judul baris kedua beraksen emas (default: "MANA LAGI?") */
  headingGold?: string;
  /** Username penanya di kotak komentar (default: "@kamu") */
  commentUser?: string;
  /** Teks komentar audiens (default: "PIRAMIDA MESIR MIN!") */
  commentText?: string;
  /** Teks banner ajakan di bawah (default: "TULIS DI KOLOM KOMENTAR 👇") */
  bottomBannerText?: string;
  /** Posisi Y tengah konten kartu (default: 380) */
  centerY?: number;
  /** Apakah menampilkan tombol LIKE & SUBSCRIBE (default: true) */
  showButtons?: boolean;
  /** Apakah menampilkan animasi gelombang siaran radio/radar di atas bangunan (default: false) */
  showRadar?: boolean;
}

/**
 * Outro CTA Template - Interaktif dengan Audiens
 * Menampilkan:
 * 1. Badge Kategori ("• KEAJAIBAN DUNIA")
 * 2. Heading Hook ("BANGUNAN DUNIA MANA LAGI?")
 * 3. Mockup Komentar Audiens ("@kamu: PIRAMIDA MESIR MIN!")
 * 4. Tombol Aksi "👍 LIKE" & "🔔 SUBSCRIBE"
 * 5. Banner Bawah "TULIS DI KOLOM KOMENTAR 👇"
 */
export const OutroCTA: React.FC<OutroCTAProps> = ({
  categoryLabel = "KEAJAIBAN DUNIA",
  headingWhite = "BANGUNAN DUNIA",
  headingGold = "MANA LAGI?",
  commentUser = "@kamu",
  commentText = "PIRAMIDA MESIR MIN!",
  bottomBannerText = "TULIS DI KOLOM KOMENTAR 👇",
  centerY = 340,
  showButtons = true,
  showRadar = false,
}) => {
  const frame = useCurrentFrame();

  // Subtle pulse animation untuk heading & comment card
  const pulse = 1 + Math.sin(frame * 0.12) * 0.02;

  // Animasi sinyal radar/gelombang siaran
  const wave1 = (frame % 30) / 30;
  const wave2 = ((frame + 15) % 30) / 30;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      {/* 1. Category Pill di Bagian Atas */}
      <div
        style={{
          position: "absolute",
          top: "140px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "#0f172a",
          border: "3px solid #eab308",
          borderRadius: "9999px",
          padding: "8px 24px",
          boxShadow: "0 6px 14px rgba(0, 0, 0, 0.4)",
        }}
      >
        <div
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            backgroundColor: "#f59e0b",
          }}
        />
        <span
          style={{
            fontFamily: "Impact, 'Arial Black', sans-serif",
            fontSize: "24px",
            color: "#ffffff",
            letterSpacing: "1.5px",
          }}
        >
          {categoryLabel}
        </span>
      </div>

      {/* 2. Main Heading: "BANGUNAN DUNIA MANA LAGI?" */}
      <div
        style={{
          position: "absolute",
          top: `${centerY - 90}px`,
          left: "50%",
          transform: `translateX(-50%) scale(${pulse})`,
          textAlign: "center",
          whiteSpace: "nowrap",
          width: "100%",
        }}
      >
        <div
          style={{
            fontFamily: "Impact, 'Arial Black', sans-serif",
            fontSize: "56px",
            color: "#ffffff",
            letterSpacing: "2px",
            textShadow: "0 6px 0 #000000, 0 10px 20px rgba(0,0,0,0.5)",
            WebkitTextStroke: "3px #000000",
          }}
        >
          {headingWhite} <span style={{ color: "#f59e0b" }}>{headingGold}</span>
        </div>
      </div>

      {/* 3. Floating Mockup Komentar Audiens */}
      <div
        style={{
          position: "absolute",
          top: `${centerY}px`,
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          backgroundColor: "#ffffff",
          border: "5px solid #000000",
          borderRadius: "24px",
          padding: "16px 24px",
          display: "flex",
          alignItems: "center",
          gap: "18px",
          boxShadow: "0 10px 0 #000000",
        }}
      >
        {/* Profile Avatar Icon */}
        <div
          style={{
            width: "62px",
            height: "62px",
            borderRadius: "50%",
            backgroundColor: "#ea580c",
            border: "3px solid #000000",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <svg width="34" height="34" viewBox="0 0 24 24" fill="#ffffff">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </div>

        {/* Comment Content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2px", flex: 1 }}>
          <span
            style={{
              fontFamily: "Impact, sans-serif",
              fontSize: "20px",
              color: "#64748b",
              letterSpacing: "0.5px",
            }}
          >
            {commentUser}
          </span>
          <span
            style={{
              fontFamily: "Impact, 'Arial Black', sans-serif",
              fontSize: "32px",
              color: "#0f172a",
              letterSpacing: "1px",
              textTransform: "uppercase",
            }}
          >
            {commentText}
          </span>
        </div>
      </div>

      {/* 4. Action Buttons: "👍 LIKE" & "🔔 SUBSCRIBE" */}
      {showButtons && (
        <div
          style={{
            position: "absolute",
            top: `${centerY + 130}px`,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "24px",
          }}
        >
          {/* Tombol LIKE Merah */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              backgroundColor: "#dc2626",
              border: "4px solid #000000",
              borderRadius: "9999px",
              padding: "10px 28px",
              boxShadow: "0 8px 0 #000000",
            }}
          >
            <span style={{ fontSize: "26px" }}>👍</span>
            <span
              style={{
                fontFamily: "Impact, 'Arial Black', sans-serif",
                fontSize: "26px",
                color: "#ffffff",
                letterSpacing: "1px",
              }}
            >
              LIKE
            </span>
          </div>

          {/* Tombol SUBSCRIBE Kuning Emas */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              backgroundColor: "#eab308",
              border: "4px solid #000000",
              borderRadius: "9999px",
              padding: "10px 28px",
              boxShadow: "0 8px 0 #000000",
            }}
          >
            <span style={{ fontSize: "26px" }}>🔔</span>
            <span
              style={{
                fontFamily: "Impact, 'Arial Black', sans-serif",
                fontSize: "26px",
                color: "#0f172a",
                letterSpacing: "1px",
              }}
            >
              SUBSCRIBE
            </span>
          </div>
        </div>
      )}

      {/* 5. Bottom Banner: "TULIS DI KOLOM KOMENTAR 👇" */}
      <div
        style={{
          position: "absolute",
          bottom: "120px",
          left: "50%",
          transform: "translateX(-50%)",
          backgroundColor: "#0f172a",
          border: "4px solid #eab308",
          borderRadius: "18px",
          padding: "16px 36px",
          boxShadow: "0 8px 0 #000000",
          textAlign: "center",
          whiteSpace: "nowrap",
        }}
      >
        <span
          style={{
            fontFamily: "Impact, 'Arial Black', sans-serif",
            fontSize: "32px",
            color: "#fde047",
            letterSpacing: "1px",
          }}
        >
          {bottomBannerText}
        </span>
      </div>

      {/* 6. Gelombang Siaran Radio/Radar di Atas Bangunan */}
      {showRadar && (
        <div
          style={{
            position: "absolute",
            bottom: "580px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "120px",
            height: "120px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: `${wave1 * 110}px`,
              height: `${wave1 * 110}px`,
              borderRadius: "50%",
              border: "3px solid #eab308",
              opacity: 1 - wave1,
            }}
          />
          <div
            style={{
              position: "absolute",
              width: `${wave2 * 110}px`,
              height: `${wave2 * 110}px`,
              borderRadius: "50%",
              border: "3px solid #f59e0b",
              opacity: 1 - wave2,
            }}
          />
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              backgroundColor: "#eab308",
              border: "2px solid #000000",
            }}
          />
        </div>
      )}
    </div>
  );
};
