import React from "react";
import { Img, staticFile } from "remotion";

export interface WatermarkProps {
  /** Preset channel: "architales" (default TimeForge) atau "negeri_dongeng" (Dedaun) */
  preset?: "architales" | "negeri_dongeng";
  /** Path ke logo avatar channel (opsional, otomatis disesuaikan dengan preset) */
  logoSrc?: string;
  /** Nama channel (opsional, otomatis disesuaikan dengan preset) */
  channelName?: string;
  /** Jarak dari atas (default: 65px) */
  top?: number;
  /** Jarak dari kanan (default: 45px) */
  right?: number;
  /** Skala ukuran (default: 1) */
  scale?: number;
  /** Warna teks channel (default: #ffffff) */
  textColor?: string;
}

/**
 * Watermark Kapsul Pojok Kanan Atas
 * Mendukung preset:
 * - "architales" -> Logo Architecture.png + Teks "The Architales"
 * - "negeri_dongeng" -> Logo negeri-dongeng.png + Teks "Negeri Dongeng"
 */
export const Watermark: React.FC<WatermarkProps> = ({
  preset = "architales",
  logoSrc,
  channelName,
  top = 65,
  right = 45,
  scale = 1.0,
  textColor = "#ffffff",
}) => {
  const isNegeriDongeng = preset === "negeri_dongeng";
  const finalLogo =
    logoSrc ??
    (isNegeriDongeng
      ? staticFile("images/negeri-dongeng.png")
      : staticFile("images/Architecture.png"));
  const finalName =
    channelName ?? (isNegeriDongeng ? "Negeri Dongeng" : "The Architales");
  const fontFamily = isNegeriDongeng
    ? "Poppins, 'Arial Black', sans-serif"
    : "Impact, 'Arial Black', sans-serif";
  const accentBorder = isNegeriDongeng ? "#facc15" : "#eab308";

  return (
    <div
      style={{
        position: "absolute",
        top: `${top}px`,
        right: `${right}px`,
        zIndex: 90,
        display: "flex",
        alignItems: "center",
        gap: "10px",
        backgroundColor: "rgba(15, 23, 42, 0.88)",
        border: isNegeriDongeng
          ? "2px solid rgba(250, 204, 21, 0.4)"
          : "2px solid rgba(255, 255, 255, 0.25)",
        borderRadius: "9999px",
        padding: "6px 16px 6px 6px",
        boxShadow: "0 6px 16px rgba(0, 0, 0, 0.5)",
        transform: `scale(${scale})`,
        transformOrigin: "top right",
      }}
    >
      {/* Avatar Bulat Channel */}
      <div
        style={{
          width: "42px",
          height: "42px",
          borderRadius: "50%",
          overflow: "hidden",
          border: `2px solid ${accentBorder}`,
          backgroundColor: "#1e293b",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Img
          src={finalLogo}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Nama Channel */}
      <span
        style={{
          fontFamily,
          fontSize: isNegeriDongeng ? "20px" : "22px",
          fontWeight: isNegeriDongeng ? 800 : 900,
          color: textColor,
          letterSpacing: "0.5px",
          textShadow: "0 2px 4px rgba(0, 0, 0, 0.8)",
          whiteSpace: "nowrap",
        }}
      >
        {finalName}
      </span>
    </div>
  );
};
