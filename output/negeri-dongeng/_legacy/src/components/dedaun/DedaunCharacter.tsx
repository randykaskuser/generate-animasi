import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export type CharacterAction =
  | "idle"
  | "talk"
  | "walk"
  | "carry_walk"
  | "laugh"
  | "shocked"
  | "proud";

export interface DedaunCharacterProps {
  role:
    | "guru_pns"
    | "guru_honorer"
    | "dokter"
    | "murid"
    | "rakyat_jelata"
    | "komandan_kolonial"
    | "sarjana"
    | "pedagang_martabak"
    | "nenek"
    | "pejabat"
    | "perantau"
    | "ibu_warung"
    | "pekerja_harian"
    | "istri_pekerja"
    | "tuan_rumah"
    | "pengendara_motor"
    | "bapak_motor"
    | "sopir_angkot";
  scale?: number;
  facing?: "left" | "right";
  action?: CharacterAction;
  hideProps?: boolean;
  femaleHair?: "kerudung" | "rambut_panjang";
}

export const DedaunCharacter: React.FC<DedaunCharacterProps> = ({
  role = "rakyat_jelata",
  scale = 1.0,
  facing = "right",
  action = "idle",
  hideProps = false,
}) => {
  const frame = useCurrentFrame();

  const isWalking = action === "walk" || action === "carry_walk";
  const isTalking = action === "talk";
  const isLaughing = action === "laugh";
  const isShocked = action === "shocked";
  const isProud = action === "proud";

  // Gentle walking step (subtle alternating leg lift, NO scissor crossing)
  const walkCycle = isWalking ? Math.sin(frame * 0.3) : 0;
  const legLeftY = isWalking ? Math.max(0, walkCycle * 14) : 0;
  const legRightY = isWalking ? Math.max(0, -walkCycle * 14) : 0;
  const bodyBobY = isWalking
    ? Math.abs(walkCycle) * 6
    : isTalking
    ? Math.abs(Math.sin(frame * 0.28)) * 5
    : Math.sin(frame * 0.12) * 2.5;

  // Idle breath motion (subtle, feet remain grounded)
  const breathY = isWalking
    ? -bodyBobY
    : isLaughing
    ? Math.sin(frame * 0.45) * 4
    : isShocked
    ? Math.sin(frame * 0.8) * 3
    : interpolate(Math.sin(frame * 0.08), [-1, 1], [-2, 2]);

  const breathScaleY = isWalking
    ? 1.0
    : isLaughing
    ? interpolate(Math.sin(frame * 0.45), [-1, 1], [0.99, 1.01])
    : interpolate(Math.sin(frame * 0.08), [-1, 1], [0.995, 1.005]);

  const headTilt = isLaughing
    ? Math.sin(frame * 0.4) * 5
    : isShocked
    ? -6
    : isProud
    ? -4
    : 0;

  // Blink every ~90 frames (3 seconds)
  const isBlinking = !isShocked && frame % 90 >= 85;

  const flip = facing === "left" ? -1 : 1;

  return (
    <div
      style={{
        position: "relative",
        width: 260,
        height: 440,
        transform: `scale(${scale}) scaleX(${flip})`,
        transformOrigin: "bottom center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Floor Contact Shadow - ALWAYS locked strictly to bottom 0 */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: 170,
          height: 22,
          backgroundColor: "rgba(80, 70, 60, 0.35)",
          borderRadius: "50%",
          filter: "blur(3px)",
        }}
      />

      {/* Main Character Body Group (rises from bottom shadow) */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: 440,
          transform: `translateY(${breathY}px) scaleY(${breathScaleY})`,
          transformOrigin: "bottom center",
        }}
      >
        {/* ========================================================== */}
        {/* RAKYAT JELATA BUTON                                        */}
        {/* ========================================================== */}
        {role === "rakyat_jelata" && (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            {/* HEAD GROUP */}
            <div
              style={{
                position: "absolute",
                top: 20,
                left: "50%",
                transform: `translateX(-50%) rotate(${headTilt}deg)`,
                transformOrigin: "bottom center",
                width: 150,
                height: 160,
                zIndex: 3,
              }}
            >
              {/* Ikat Kepala Cokelat / Oranye */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 145,
                  height: 55,
                  backgroundColor: "#b45309",
                  borderRadius: "35px 35px 8px 8px",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.12)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    right: -6,
                    top: 18,
                    width: 18,
                    height: 26,
                    backgroundColor: "#92400e",
                    borderRadius: "50% 8px 8px 50%",
                    transform: "rotate(15deg)",
                  }}
                />
              </div>

              {/* Chibi Face */}
              <div
                style={{
                  position: "absolute",
                  top: 22,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 130,
                  height: 135,
                  backgroundColor: "#f5d0b5",
                  borderRadius: "50%",
                  boxShadow: "0 6px 12px rgba(0,0,0,0.06)",
                }}
              >
                {/* Eyes */}
                <div style={{ position: "absolute", top: 48, left: 28, display: "flex", gap: 38 }}>
                  {isBlinking ? (
                    <>
                      <div style={{ width: 12, height: 3, backgroundColor: "#3d3534", borderRadius: 2 }} />
                      <div style={{ width: 12, height: 3, backgroundColor: "#3d3534", borderRadius: 2 }} />
                    </>
                  ) : (
                    <>
                      <div style={{ width: 9, height: 12, backgroundColor: "#3d3534", borderRadius: "50%" }} />
                      <div style={{ width: 9, height: 12, backgroundColor: "#3d3534", borderRadius: "50%" }} />
                    </>
                  )}
                </div>

                {/* Blush */}
                <div style={{ position: "absolute", top: 62, left: 14, width: 20, height: 12, backgroundColor: "rgba(234, 88, 12, 0.35)", borderRadius: "50%" }} />
                <div style={{ position: "absolute", top: 62, right: 14, width: 20, height: 12, backgroundColor: "rgba(234, 88, 12, 0.35)", borderRadius: "50%" }} />

                {/* Mouth */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 24,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: isProud ? 24 : 18,
                    height: isProud ? 10 : 6,
                    borderBottom: "3px solid #3d3534",
                    borderRadius: "0 0 12px 12px",
                  }}
                />
              </div>
            </div>

            {/* TORSO */}
            <div
              style={{
                position: "absolute",
                top: 165,
                left: "50%",
                transform: "translateX(-50%)",
                width: 130,
                height: 155,
                backgroundColor: "#78350f",
                borderRadius: "14px 14px 4px 4px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                zIndex: 2,
              }}
            >
              {/* Golden Yellow Belt */}
              <div style={{ position: "absolute", bottom: 16, width: "100%", height: 16, backgroundColor: "#d97706" }} />
            </div>

            {/* ARMS / CARRYING ROCK */}
            {action === "carry_walk" ? (
              <div
                style={{
                  position: "absolute",
                  top: 180,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 150,
                  height: 100,
                  zIndex: 4,
                }}
              >
                <div style={{ position: "absolute", left: 10, top: 10, width: 28, height: 60, backgroundColor: "#78350f", borderRadius: 10, transform: "rotate(30deg)" }} />
                <div style={{ position: "absolute", right: 10, top: 10, width: 28, height: 60, backgroundColor: "#78350f", borderRadius: 10, transform: "rotate(-30deg)" }} />
                {/* Limestone Block */}
                <div
                  style={{
                    position: "absolute",
                    top: 20,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 105,
                    height: 68,
                    backgroundColor: "#fef08a",
                    border: "4px solid #ca8a04",
                    borderRadius: 10,
                    boxShadow: "0 6px 14px rgba(0,0,0,0.18)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ fontSize: 12, fontWeight: 900, color: "#854d0e", fontFamily: "Poppins, sans-serif" }}>
                    Batu Karang
                  </span>
                </div>
              </div>
            ) : (
              <>
                <div style={{ position: "absolute", top: 175, left: 50, width: 24, height: 85, backgroundColor: "#662d0b", borderRadius: 12, zIndex: 1 }} />
                <div style={{ position: "absolute", top: 175, right: 50, width: 24, height: 85, backgroundColor: "#78350f", borderRadius: 12, zIndex: 3 }} />
              </>
            )}

            {/* LEGS (Clean parallel vertical stick legs, alternating step) */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: 100,
                height: 105,
                display: "flex",
                justifyContent: "space-between",
                zIndex: 1,
              }}
            >
              {/* Left Leg */}
              <div
                style={{
                  width: 38,
                  height: 95,
                  backgroundColor: "#7c350c",
                  borderRadius: "4px 4px 6px 6px",
                  transform: `translateY(${-legLeftY}px)`,
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: -3,
                    width: 44,
                    height: 16,
                    backgroundColor: "#f5d0b5",
                    borderRadius: "6px 10px 4px 4px",
                  }}
                />
              </div>

              {/* Right Leg */}
              <div
                style={{
                  width: 38,
                  height: 95,
                  backgroundColor: "#92400e",
                  borderRadius: "4px 4px 6px 6px",
                  transform: `translateY(${-legRightY}px)`,
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: -3,
                    width: 44,
                    height: 16,
                    backgroundColor: "#f5d0b5",
                    borderRadius: "6px 10px 4px 4px",
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* KOMANDAN KOLONIAL EROPA                                    */}
        {/* ========================================================== */}
        {role === "komandan_kolonial" && (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            {/* HEAD GROUP */}
            <div
              style={{
                position: "absolute",
                top: 15,
                left: "50%",
                transform: `translateX(-50%) rotate(${headTilt}deg)`,
                transformOrigin: "bottom center",
                width: 190,
                height: 175,
                zIndex: 3,
              }}
            >
              {/* Bicorne Hat */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 190,
                  height: 65,
                  backgroundColor: "#0f172a",
                  borderTop: "5px solid #eab308",
                  borderRadius: "90px 90px 16px 16px",
                  boxShadow: "0 6px 12px rgba(0,0,0,0.15)",
                  zIndex: 5,
                }}
              >
                <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", width: 18, height: 18, borderRadius: "50%", backgroundColor: "#eab308", border: "2px solid #dc2626" }} />
              </div>

              {/* Pale Face */}
              <div
                style={{
                  position: "absolute",
                  top: 36,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 130,
                  height: 135,
                  backgroundColor: "#fee2e2",
                  borderRadius: "50%",
                  boxShadow: "0 6px 12px rgba(0,0,0,0.06)",
                }}
              >
                {/* Eyes */}
                <div style={{ position: "absolute", top: 48, left: 26, display: "flex", gap: 38 }}>
                  {isShocked ? (
                    <>
                      <div style={{ width: 16, height: 16, backgroundColor: "#1e293b", borderRadius: "50%", border: "2px solid #ffffff" }} />
                      <div style={{ width: 16, height: 16, backgroundColor: "#1e293b", borderRadius: "50%", border: "2px solid #ffffff" }} />
                    </>
                  ) : (
                    <>
                      <div style={{ width: 12, height: 4, backgroundColor: "#1e293b", transform: "rotate(-10deg)" }} />
                      <div style={{ width: 12, height: 4, backgroundColor: "#1e293b", transform: "rotate(10deg)" }} />
                    </>
                  )}
                </div>

                {/* Mouth */}
                {isLaughing ? (
                  <div
                    style={{
                      position: "absolute",
                      bottom: 20,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: 28,
                      height: 18,
                      backgroundColor: "#881337",
                      borderRadius: "0 0 14px 14px",
                      border: "2px solid #1e293b",
                      overflow: "hidden",
                    }}
                  >
                    <div style={{ width: 18, height: 8, backgroundColor: "#ffffff", margin: "0 auto", borderRadius: "0 0 4px 4px" }} />
                  </div>
                ) : isShocked ? (
                  <div
                    style={{
                      position: "absolute",
                      bottom: 22,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: 20,
                      height: 20,
                      backgroundColor: "#881337",
                      borderRadius: "50%",
                      border: "2px solid #1e293b",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      position: "absolute",
                      bottom: 26,
                      left: "50%",
                      transform: "translateX(-40%) rotate(-8deg)",
                      width: 20,
                      height: 4,
                      backgroundColor: "#1e293b",
                      borderRadius: 2,
                    }}
                  />
                )}
              </div>
            </div>

            {/* Royal Blue Military Uniform */}
            <div
              style={{
                position: "absolute",
                top: 170,
                left: "50%",
                transform: "translateX(-50%)",
                width: 140,
                height: 160,
                backgroundColor: "#1e3a8a",
                borderRadius: "14px 14px 4px 4px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                zIndex: 2,
              }}
            >
              <div style={{ position: "absolute", top: 4, left: 6, width: 26, height: 10, backgroundColor: "#eab308", borderRadius: 3 }} />
              <div style={{ position: "absolute", top: 4, right: 6, width: 26, height: 10, backgroundColor: "#eab308", borderRadius: 3 }} />
              <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 30, height: "100%", backgroundColor: "#dc2626" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, marginTop: 18 }}>
                  <div style={{ width: 8, height: 8, backgroundColor: "#eab308", borderRadius: "50%" }} />
                  <div style={{ width: 8, height: 8, backgroundColor: "#eab308", borderRadius: "50%" }} />
                  <div style={{ width: 8, height: 8, backgroundColor: "#eab308", borderRadius: "50%" }} />
                </div>
              </div>
            </div>

            {/* Commander Arms */}
            {isShocked ? (
              <>
                <div style={{ position: "absolute", top: 155, left: 30, width: 26, height: 80, backgroundColor: "#1e3a8a", borderRadius: 12, transform: "rotate(-50deg)", zIndex: 3 }} />
                <div style={{ position: "absolute", top: 155, right: 30, width: 26, height: 80, backgroundColor: "#1e3a8a", borderRadius: 12, transform: "rotate(50deg)", zIndex: 3 }} />
              </>
            ) : isLaughing ? (
              <>
                <div style={{ position: "absolute", top: 180, left: 40, width: 26, height: 75, backgroundColor: "#1e3a8a", borderRadius: 12, transform: "rotate(35deg)", zIndex: 3 }} />
                <div style={{ position: "absolute", top: 180, right: 40, width: 26, height: 75, backgroundColor: "#1e3a8a", borderRadius: 12, transform: "rotate(-35deg)", zIndex: 3 }} />
              </>
            ) : (
              <>
                <div style={{ position: "absolute", top: 180, left: 50, width: 24, height: 85, backgroundColor: "#172554", borderRadius: 12 }} />
                <div style={{ position: "absolute", top: 180, right: 50, width: 24, height: 85, backgroundColor: "#1e3a8a", borderRadius: 12 }} />
              </>
            )}

            {/* LEGS & BOOTS */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: 95,
                height: 105,
                display: "flex",
                justifyContent: "space-between",
                zIndex: 1,
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 95,
                  backgroundColor: "#f8fafc",
                  borderRadius: 4,
                  transform: `translateY(${-legLeftY}px)`,
                  position: "relative",
                }}
              >
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 42, height: 22, backgroundColor: "#0f172a", borderRadius: "4px 8px 6px 4px" }} />
              </div>
              <div
                style={{
                  width: 38,
                  height: 95,
                  backgroundColor: "#f8fafc",
                  borderRadius: 4,
                  transform: `translateY(${-legRightY}px)`,
                  position: "relative",
                }}
              >
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 42, height: 22, backgroundColor: "#0f172a", borderRadius: "8px 4px 4px 6px" }} />
              </div>
            </div>
          </div>
        )}

        {/* GURU HONORER / PNS FALLBACKS */}
        {role === "guru_honorer" && (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            <div style={{ position: "absolute", top: 30, left: "50%", transform: "translateX(-50%)", width: 160, height: 180, backgroundColor: "#945353", borderRadius: "80px 80px 60px 60px" }}>
              <div style={{ position: "absolute", top: 30, left: "50%", transform: "translateX(-50%)", width: 110, height: 120, backgroundColor: "#fae1ce", borderRadius: "50%" }} />
            </div>
            <div style={{ position: "absolute", top: 210, left: "50%", transform: "translateX(-50%)", width: 120, height: 140, backgroundColor: "#608075", borderRadius: "14px 14px 4px 4px" }} />
            <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 130, height: 85, backgroundColor: "#485c54" }} />
          </div>
        )}

        {/* ========================================================== */}
        {/* SARJANA (KEMEJA PUTIH, DASI, CELANA HITAM, MAP LAMARAN)   */}
        {/* ========================================================== */}
        {role === "sarjana" && (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            {/* HEAD GROUP */}
            <div
              style={{
                position: "absolute",
                top: 20,
                left: "50%",
                transform: `translateX(-50%) rotate(${headTilt}deg)`,
                transformOrigin: "bottom center",
                width: 150,
                height: 160,
                zIndex: 3,
              }}
            >
              {/* Rambut Belah Samping Rapi Pemuda */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 140,
                  height: 110,
                  backgroundColor: "#1e293b",
                  borderRadius: "50px 50px 20px 20px",
                  zIndex: 1,
                }}
              >
                <div style={{ position: "absolute", top: 10, left: 18, width: 45, height: 25, backgroundColor: "#0f172a", borderRadius: "0 0 20px 0" }} />
              </div>

              {/* Wajah Chibi */}
              <div
                style={{
                  position: "absolute",
                  top: 22,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 130,
                  height: 135,
                  backgroundColor: "#f5d0b5",
                  borderRadius: "50%",
                  zIndex: 2,
                  boxShadow: "0 6px 12px rgba(0,0,0,0.06)",
                }}
              >
                {/* Mata */}
                <div style={{ position: "absolute", top: 55, left: 32, display: "flex", gap: 40 }}>
                  <div style={{ width: 10, height: 10, backgroundColor: "#0f172a", borderRadius: "50%" }} />
                  <div style={{ width: 10, height: 10, backgroundColor: "#0f172a", borderRadius: "50%" }} />
                </div>
                {/* Pipi Merona Lembut */}
                <div style={{ position: "absolute", top: 68, left: 14, width: 20, height: 12, backgroundColor: "rgba(244, 114, 182, 0.4)", borderRadius: "50%" }} />
                <div style={{ position: "absolute", top: 68, right: 14, width: 20, height: 12, backgroundColor: "rgba(244, 114, 182, 0.4)", borderRadius: "50%" }} />
                {/* Mulut */}
                <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", width: 10, height: 4, backgroundColor: "#881337", borderRadius: 4 }} />
              </div>
            </div>

            {/* TORSO: Kemeja Putih & Dasi */}
            <div
              style={{
                position: "absolute",
                top: 165,
                left: "50%",
                transform: "translateX(-50%)",
                width: 130,
                height: 155,
                backgroundColor: "#ffffff",
                borderRadius: "14px 14px 4px 4px",
                border: "2px solid #e2e8f0",
                boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
                zIndex: 2,
              }}
            >
              <div style={{ position: "absolute", top: 6, left: "50%", transform: "translateX(-50%)", width: 14, height: 85, backgroundColor: "#0f172a", clipPath: "polygon(0 0, 100% 0, 80% 100%, 50% 115%, 20% 100%)" }} />
              <div style={{ position: "absolute", bottom: 0, width: "100%", height: 14, backgroundColor: "#0f172a" }} />
            </div>

            {/* ARMS & MAP COKELAT LAMARAN */}
            <div style={{ position: "absolute", top: 175, right: 38, width: 22, height: 80, backgroundColor: "#f1f5f9", borderRadius: 10, zIndex: 1 }} />
            <div style={{ position: "absolute", top: 175, left: 20, width: 75, height: 95, zIndex: 4 }}>
              <div style={{ width: 22, height: 75, backgroundColor: "#ffffff", borderRadius: 10, transform: hideProps ? "rotate(0deg)" : "rotate(20deg)" }} />
              {!hideProps && (
                <div
                  style={{
                    position: "absolute",
                    bottom: -10,
                    left: -15,
                    width: 65,
                    height: 85,
                    backgroundColor: "#b45309",
                    border: "2px solid #78350f",
                    borderRadius: 6,
                    boxShadow: "0 4px 8px rgba(0,0,0,0.18)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 4,
                  }}
                >
                  <div style={{ width: 45, height: 12, backgroundColor: "#fef3c7", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: 7, fontWeight: 900, color: "#92400e", fontFamily: "Poppins" }}>LAMARAN</span>
                  </div>
                </div>
              )}
            </div>

            {/* LEGS: Celana Hitam */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: 100,
                height: 105,
                display: "flex",
                justifyContent: "space-between",
                zIndex: 1,
              }}
            >
              <div style={{ width: 38, height: 95, backgroundColor: "#1e293b", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legLeftY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 42, height: 18, backgroundColor: "#0f172a", borderRadius: "4px 8px 4px 4px" }} />
              </div>
              <div style={{ width: 38, height: 95, backgroundColor: "#1e293b", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legRightY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 42, height: 18, backgroundColor: "#0f172a", borderRadius: "4px 8px 4px 4px" }} />
              </div>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* PEDAGANG MARTABAK (DANU - CELEMEK & SPATULA)               */}
        {/* ========================================================== */}
        {role === "pedagang_martabak" && (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            <div
              style={{
                position: "absolute",
                top: 20,
                left: "50%",
                transform: `translateX(-50%) rotate(${headTilt}deg)`,
                transformOrigin: "bottom center",
                width: 150,
                height: 160,
                zIndex: 3,
              }}
            >
              <div style={{ position: "absolute", top: 4, left: "50%", transform: "translateX(-50%)", width: 140, height: 38, backgroundColor: "#f59e0b", borderRadius: "20px 20px 8px 8px", zIndex: 1 }} />
              <div style={{ position: "absolute", top: 22, left: "50%", transform: "translateX(-50%)", width: 130, height: 135, backgroundColor: "#f5d0b5", borderRadius: "50%", boxShadow: "0 6px 12px rgba(0,0,0,0.06)" }}>
                <div style={{ position: "absolute", top: 48, left: 28, display: "flex", gap: 38 }}>
                  <div style={{ width: 14, height: 6, borderTop: "3px solid #3d3534", borderRadius: "10px 10px 0 0" }} />
                  <div style={{ width: 14, height: 6, borderTop: "3px solid #3d3534", borderRadius: "10px 10px 0 0" }} />
                </div>
                <div style={{ position: "absolute", top: 60, left: 14, width: 22, height: 14, backgroundColor: "rgba(239, 68, 68, 0.4)", borderRadius: "50%" }} />
                <div style={{ position: "absolute", top: 60, right: 14, width: 22, height: 14, backgroundColor: "rgba(239, 68, 68, 0.4)", borderRadius: "50%" }} />
                <div style={{ position: "absolute", bottom: 22, left: "50%", transform: "translateX(-50%)", width: 24, height: 14, backgroundColor: "#b91c1c", borderRadius: "0 0 16px 16px", overflow: "hidden", border: "2px solid #3d3534" }}>
                  <div style={{ width: 16, height: 6, backgroundColor: "#ffffff", margin: "0 auto", borderRadius: "0 0 4px 4px" }} />
                </div>
              </div>
            </div>

            <div style={{ position: "absolute", top: 165, left: "50%", transform: "translateX(-50%)", width: 130, height: 155, backgroundColor: "#f59e0b", borderRadius: "14px 14px 4px 4px", zIndex: 2 }}>
              <div style={{ position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)", width: 95, height: 130, backgroundColor: "#78350f", borderRadius: "10px 10px 4px 4px" }} />
            </div>

            <div style={{ position: "absolute", top: 175, left: 35, width: 24, height: 80, backgroundColor: "#f59e0b", borderRadius: 10, zIndex: 1 }} />
            <div style={{ position: "absolute", top: 175, right: 25, width: 70, height: 90, zIndex: 4 }}>
              <div style={{ width: 24, height: 75, backgroundColor: "#f59e0b", borderRadius: 10, transform: "rotate(-25deg)" }} />
              <div style={{ position: "absolute", bottom: -8, right: 10, width: 14, height: 50, backgroundColor: "#cbd5e1", border: "2px solid #475569", borderRadius: 3, transform: "rotate(20deg)" }}>
                <div style={{ position: "absolute", top: -14, left: -6, width: 26, height: 18, backgroundColor: "#94a3b8", borderRadius: 3 }} />
              </div>
            </div>

            <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 100, height: 105, display: "flex", justifyContent: "space-between", zIndex: 1 }}>
              <div style={{ width: 38, height: 95, backgroundColor: "#475569", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legLeftY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 42, height: 16, backgroundColor: "#b45309", borderRadius: "4px 8px 4px 4px" }} />
              </div>
              <div style={{ width: 38, height: 95, backgroundColor: "#475569", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legRightY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 42, height: 16, backgroundColor: "#b45309", borderRadius: "4px 8px 4px 4px" }} />
              </div>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* NENEK SUMI (LANSIA SEDERHANA, SABAR, MEMEGANG KUPON/BERAS) */}
        {/* ========================================================== */}
        {role === "nenek" && (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            {/* HEAD GROUP */}
            <div
              style={{
                position: "absolute",
                top: 28,
                left: "50%",
                transform: `translateX(-50%) rotate(${headTilt + 3}deg)`,
                transformOrigin: "bottom center",
                width: 145,
                height: 155,
                zIndex: 3,
              }}
            >
              {/* Sanggul Uban */}
              <div style={{ position: "absolute", top: 40, left: -12, width: 48, height: 48, backgroundColor: "#94a3b8", borderRadius: "50%", border: "2px solid #64748b", zIndex: 0 }} />
              {/* Rambut Uban Abu-Abu */}
              <div style={{ position: "absolute", top: 8, left: "50%", transform: "translateX(-50%)", width: 135, height: 135, backgroundColor: "#94a3b8", borderRadius: "50%", border: "2px solid #64748b", zIndex: 1 }}>
                <div style={{ position: "absolute", top: 12, left: 24, width: 35, height: 4, backgroundColor: "#e2e8f0", borderRadius: 4, transform: "rotate(-15deg)" }} />
                <div style={{ position: "absolute", top: 16, right: 28, width: 30, height: 4, backgroundColor: "#e2e8f0", borderRadius: 4, transform: "rotate(20deg)" }} />
              </div>
              {/* Wajah Lembut */}
              <div style={{ position: "absolute", top: 24, left: "50%", transform: "translateX(-50%)", width: 120, height: 125, backgroundColor: "#f5d0b5", borderRadius: "50%", zIndex: 2, boxShadow: "0 4px 8px rgba(0,0,0,0.06)" }}>
                <div style={{ position: "absolute", top: 48, left: 24, display: "flex", gap: 36 }}>
                  <div style={{ width: 14, height: 6, borderTop: "3px solid #574c43", borderRadius: "10px 10px 0 0" }} />
                  <div style={{ width: 14, height: 6, borderTop: "3px solid #574c43", borderRadius: "10px 10px 0 0" }} />
                </div>
                <div style={{ position: "absolute", top: 58, left: 16, width: 10, height: 3, backgroundColor: "#d7a98b", borderRadius: 2 }} />
                <div style={{ position: "absolute", top: 58, right: 16, width: 10, height: 3, backgroundColor: "#d7a98b", borderRadius: 2 }} />
                <div style={{ position: "absolute", top: 62, left: 20, width: 18, height: 10, backgroundColor: "rgba(244, 114, 182, 0.2)", borderRadius: "50%" }} />
                <div style={{ position: "absolute", top: 62, right: 20, width: 18, height: 10, backgroundColor: "rgba(244, 114, 182, 0.2)", borderRadius: "50%" }} />
                <div style={{ position: "absolute", bottom: 26, left: "50%", transform: "translateX(-50%)", width: 16, height: 8, borderBottom: "3px solid #574c43", borderRadius: "0 0 12px 12px" }} />
              </div>
            </div>

            {/* TORSO: Kebaya Sederhana & Selendang Batik */}
            <div style={{ position: "absolute", top: 165, left: "50%", transform: "translateX(-50%)", width: 125, height: 155, backgroundColor: "#7e6d78", borderRadius: "14px 14px 4px 4px", boxShadow: "0 4px 10px rgba(0,0,0,0.06)", zIndex: 2 }}>
              <div style={{ position: "absolute", top: 22, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ width: 8, height: 8, backgroundColor: "#fef08a", borderRadius: "50%", border: "1px solid #ca8a04" }} />
                <div style={{ width: 8, height: 8, backgroundColor: "#fef08a", borderRadius: "50%", border: "1px solid #ca8a04" }} />
                <div style={{ width: 8, height: 8, backgroundColor: "#fef08a", borderRadius: "50%", border: "1px solid #ca8a04" }} />
              </div>
              <div style={{ position: "absolute", top: -6, left: 10, width: 44, height: 160, backgroundColor: "#854d0e", borderLeft: "2px solid #573d28", borderRight: "2px solid #573d28", transform: "rotate(14deg)", borderRadius: "6px", opacity: 0.95, overflow: "hidden" }}>
                {[15, 35, 55, 75, 95, 115, 135].map((py, idx) => (
                  <div key={idx} style={{ position: "absolute", top: py, left: 0, right: 0, height: 3, backgroundColor: "#ca8a04", opacity: 0.6 }} />
                ))}
              </div>
            </div>

            {/* ARMS & PROPS (Kupon Kumal ATAU Beras 5kg & Minyak) */}
            <div style={{ position: "absolute", top: 175, left: 32, width: 22, height: 75, backgroundColor: "#7e6d78", borderRadius: 10, zIndex: 1 }} />
            <div style={{ position: "absolute", top: 175, right: 20, width: 80, height: 100, zIndex: 4 }}>
              <div style={{ width: 22, height: 75, backgroundColor: "#7e6d78", borderRadius: 10, transform: "rotate(-18deg)" }} />
              {isWalking || isProud ? (
                <div style={{ position: "absolute", bottom: -20, right: -10, width: 75, height: 85, backgroundColor: "#fef3c7", border: "2px solid #d97706", borderRadius: "10px 10px 14px 14px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 8px rgba(0,0,0,0.15)" }}>
                  <span style={{ fontSize: 9, fontWeight: 900, color: "#92400e", fontFamily: "Poppins" }}>BERAS</span>
                  <span style={{ fontSize: 13, fontWeight: 900, color: "#b45309", fontFamily: "Poppins" }}>5 KG</span>
                  <div style={{ position: "absolute", bottom: 4, right: -18, width: 26, height: 40, backgroundColor: "#fde047", border: "2px solid #ca8a04", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: 6, fontWeight: 800, color: "#854d0e" }}>MINYAK</span>
                  </div>
                </div>
              ) : (
                <div style={{ position: "absolute", bottom: -5, right: 0, width: 58, height: 68, backgroundColor: "#fef08a", border: "2px dashed #ca8a04", borderRadius: 4, transform: "rotate(8deg)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 3px 6px rgba(0,0,0,0.15)", padding: 2 }}>
                  <span style={{ fontSize: 7, fontWeight: 800, color: "#78350f", letterSpacing: 0.5 }}>ANTREAN</span>
                  <span style={{ fontSize: 18, fontWeight: 900, color: "#b91c1c", fontFamily: "Impact" }}>342</span>
                  <span style={{ fontSize: 6, color: "#a16207" }}>BERAS 5KG</span>
                </div>
              )}
            </div>

            {/* LEGS: Kain Jarik Batik Panjang */}
            <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 95, height: 105, display: "flex", justifyContent: "space-between", zIndex: 1 }}>
              <div style={{ width: 36, height: 95, backgroundColor: "#78350f", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legLeftY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 40, height: 14, backgroundColor: "#573d28", borderRadius: "4px 8px 4px 4px" }} />
              </div>
              <div style={{ width: 36, height: 95, backgroundColor: "#78350f", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legRightY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 40, height: 14, backgroundColor: "#573d28", borderRadius: "4px 8px 4px 4px" }} />
              </div>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* PEJABAT FORMAL (PECI HITAM, JAS RAPI, SENYUM LEBAR KAMERA)  */}
        {/* ========================================================== */}
        {role === "pejabat" && (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            {/* HEAD GROUP */}
            <div
              style={{
                position: "absolute",
                top: 15,
                left: "50%",
                transform: `translateX(-50%) rotate(${headTilt}deg)`,
                transformOrigin: "bottom center",
                width: 150,
                height: 165,
                zIndex: 3,
              }}
            >
              {/* Peci Hitam Khas Formal */}
              <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 120, height: 48, backgroundColor: "#090d16", border: "2px solid #334155", borderRadius: "10px 10px 4px 4px", zIndex: 3, boxShadow: "0 4px 8px rgba(0,0,0,0.3)" }} />
              {/* Rambut Samping */}
              <div style={{ position: "absolute", top: 36, left: "50%", transform: "translateX(-50%)", width: 135, height: 120, backgroundColor: "#090d16", borderRadius: "50%", zIndex: 1 }} />
              {/* Wajah Bersih & Berkilau */}
              <div style={{ position: "absolute", top: 36, left: "50%", transform: "translateX(-50%)", width: 124, height: 120, backgroundColor: "#f5d0b5", borderRadius: "50%", zIndex: 2, boxShadow: "0 4px 8px rgba(0,0,0,0.06)" }}>
                <div style={{ position: "absolute", top: 34, left: 26, width: 20, height: 5, backgroundColor: "#1e293b", borderRadius: 3, transform: "rotate(-5deg)" }} />
                <div style={{ position: "absolute", top: 34, right: 26, width: 20, height: 5, backgroundColor: "#1e293b", borderRadius: 3, transform: "rotate(5deg)" }} />
                <div style={{ position: "absolute", top: 48, left: 30, display: "flex", gap: 34 }}>
                  <div style={{ width: 12, height: 6, borderTop: "3px solid #1e293b", borderRadius: "10px 10px 0 0" }} />
                  <div style={{ width: 12, height: 6, borderTop: "3px solid #1e293b", borderRadius: "10px 10px 0 0" }} />
                </div>
                <div style={{ position: "absolute", bottom: 22, left: "50%", transform: "translateX(-50%)", width: 32, height: 16, backgroundColor: "#b91c1c", borderRadius: "0 0 20px 20px", border: "2px solid #1e293b", overflow: "hidden", display: "flex", justifyContent: "center" }}>
                  <div style={{ width: 24, height: 8, backgroundColor: "#ffffff", borderRadius: "0 0 4px 4px" }} />
                </div>
              </div>
            </div>

            {/* TORSO: Jas Hitam Formal & Dasi Merah */}
            <div style={{ position: "absolute", top: 165, left: "50%", transform: "translateX(-50%)", width: 135, height: 155, backgroundColor: "#1e293b", borderRadius: "14px 14px 4px 4px", border: "2px solid #0f172a", boxShadow: "0 6px 14px rgba(0,0,0,0.15)", zIndex: 2 }}>
              <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 50, height: 55, backgroundColor: "#ffffff", clipPath: "polygon(0 0, 100% 0, 50% 100%)" }} />
              <div style={{ position: "absolute", top: 8, left: "50%", transform: "translateX(-50%)", width: 14, height: 90, backgroundColor: "#dc2626", clipPath: "polygon(0 0, 100% 0, 80% 100%, 50% 120%, 20% 100%)" }} />
              <div style={{ position: "absolute", top: 35, left: 20, width: 12, height: 12, backgroundColor: "#facc15", borderRadius: "50%", border: "1px solid #ca8a04", boxShadow: "0 0 6px rgba(250, 204, 21, 0.8)" }} />
              <div style={{ position: "absolute", bottom: 25, left: "50%", transform: "translateX(-50%)", width: 6, height: 6, backgroundColor: "#0f172a", borderRadius: "50%" }} />
            </div>

            {/* ARMS & MIKROFON */}
            <div style={{ position: "absolute", top: 175, left: 30, width: 24, height: 80, backgroundColor: "#1e293b", borderRadius: 10, zIndex: 1 }} />
            <div style={{ position: "absolute", top: 175, right: 18, width: 80, height: 100, zIndex: 4 }}>
              <div style={{ width: 24, height: 75, backgroundColor: "#1e293b", borderRadius: 10, transform: "rotate(-25deg)" }} />
              <div style={{ position: "absolute", top: 25, right: -12, width: 16, height: 45, backgroundColor: "#475569", borderRadius: 3, transform: "rotate(15deg)", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ position: "absolute", top: -14, width: 22, height: 20, backgroundColor: "#eab308", borderRadius: "50%", border: "2px solid #ca8a04" }} />
              </div>
            </div>

            {/* LEGS: Celana Hitam Formal */}
            <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 100, height: 105, display: "flex", justifyContent: "space-between", zIndex: 1 }}>
              <div style={{ width: 38, height: 95, backgroundColor: "#0f172a", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legLeftY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 44, height: 18, backgroundColor: "#020617", borderRadius: "4px 8px 4px 4px", borderTop: "1px solid #475569" }} />
              </div>
              <div style={{ width: 38, height: 95, backgroundColor: "#0f172a", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legRightY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 44, height: 18, backgroundColor: "#020617", borderRadius: "4px 8px 4px 4px", borderTop: "1px solid #475569" }} />
              </div>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* PERANTAU (BAYU - JAKET LUSUH, RANSEL, KOIN RECEH & 2 RIBU) */}
        {/* ========================================================== */}
        {role === "perantau" && (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            {/* HEAD GROUP */}
            <div
              style={{
                position: "absolute",
                top: 22,
                left: "50%",
                transform: `translateX(-50%) rotate(${headTilt}deg)`,
                transformOrigin: "bottom center",
                width: 150,
                height: 160,
                zIndex: 3,
              }}
            >
              {/* Rambut Berantakan Khas Pemuda Perantau */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 140,
                  height: 115,
                  backgroundColor: "#1e293b",
                  borderRadius: "40px 40px 20px 20px",
                  zIndex: 1,
                }}
              >
                <div style={{ position: "absolute", top: 12, left: 14, width: 35, height: 30, backgroundColor: "#0f172a", borderRadius: "0 0 15px 0" }} />
                <div style={{ position: "absolute", top: 12, right: 18, width: 30, height: 26, backgroundColor: "#0f172a", borderRadius: "0 0 0 15px" }} />
              </div>

              {/* Wajah Lembut Lelah */}
              <div
                style={{
                  position: "absolute",
                  top: 24,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 128,
                  height: 130,
                  backgroundColor: "#f5d0b5",
                  borderRadius: "50%",
                  zIndex: 2,
                  boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
                }}
              >
                {/* Mata Sabar / Menunduk Lelah */}
                <div style={{ position: "absolute", top: 52, left: 28, display: "flex", gap: 38 }}>
                  <div style={{ width: 12, height: 6, borderTop: "3px solid #334155", borderRadius: "10px 10px 0 0" }} />
                  <div style={{ width: 12, height: 6, borderTop: "3px solid #334155", borderRadius: "10px 10px 0 0" }} />
                </div>
                {/* Pipi Hangat */}
                <div style={{ position: "absolute", top: 64, left: 16, width: 18, height: 10, backgroundColor: "rgba(244, 114, 182, 0.3)", borderRadius: "50%" }} />
                <div style={{ position: "absolute", top: 64, right: 16, width: 18, height: 10, backgroundColor: "rgba(244, 114, 182, 0.3)", borderRadius: "50%" }} />
                {/* Mulut Menahan Haru */}
                <div style={{ position: "absolute", bottom: 26, left: "50%", transform: "translateX(-50%)", width: 12, height: 4, backgroundColor: "#881337", borderRadius: 4 }} />
              </div>
            </div>

            {/* TORSO: Jaket Kasual Abu-Abu & Tali Ransel Selempang */}
            <div
              style={{
                position: "absolute",
                top: 165,
                left: "50%",
                transform: "translateX(-50%)",
                width: 130,
                height: 155,
                backgroundColor: "#475569",
                borderRadius: "14px 14px 4px 4px",
                border: "2px solid #334155",
                boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                zIndex: 2,
              }}
            >
              {/* Kaos Dalam Abu-Abu Muda */}
              <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 38, height: 45, backgroundColor: "#cbd5e1", borderRadius: "0 0 10px 10px" }} />
              {/* Ritsleting Jaket */}
              <div style={{ position: "absolute", top: 40, left: "50%", transform: "translateX(-50%)", width: 3, height: 110, backgroundColor: "#94a3b8" }} />
              {/* Tali Ransel Cokelat Melintang */}
              <div style={{ position: "absolute", top: 0, left: 16, width: 18, height: 155, backgroundColor: "#78350f", transform: "rotate(8deg)", opacity: 0.9 }} />
            </div>

            {/* ARMS & PROPS (Uang 2000 Lusuh & Koin Receh) */}
            <div style={{ position: "absolute", top: 175, left: 32, width: 22, height: 75, backgroundColor: "#475569", borderRadius: 10, zIndex: 1 }} />
            
            <div style={{ position: "absolute", top: 175, right: 20, width: 80, height: 100, zIndex: 4 }}>
              <div style={{ width: 22, height: 75, backgroundColor: "#475569", borderRadius: 10, transform: hideProps ? "rotate(0deg)" : "rotate(-18deg)" }} />

              {/* Uang Kertas 2000 & Koin di Tangan (Hanya jika tidak hideProps) */}
              {!hideProps && (
                <div
                  style={{
                    position: "absolute",
                    bottom: -15,
                    right: -10,
                    width: 65,
                    height: 40,
                    backgroundColor: "#84cc16",
                    border: "2px solid #4d7c0f",
                    borderRadius: 4,
                    transform: "rotate(6deg)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 3px 6px rgba(0,0,0,0.2)",
                    gap: 4,
                  }}
                >
                  <span style={{ fontSize: 9, fontWeight: 900, color: "#14532d", fontFamily: "Impact" }}>2.000</span>
                  {/* 2 Keping Koin Kuningan */}
                  <div style={{ width: 12, height: 12, backgroundColor: "#facc15", borderRadius: "50%", border: "1px solid #ca8a04" }} />
                  <div style={{ width: 10, height: 10, backgroundColor: "#facc15", borderRadius: "50%", border: "1px solid #ca8a04", marginLeft: -6 }} />
                </div>
              )}
            </div>

            {/* LEGS: Celana Jeans Gelap & Sepatu Kets */}
            <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 95, height: 105, display: "flex", justifyContent: "space-between", zIndex: 1 }}>
              <div style={{ width: 36, height: 95, backgroundColor: "#1e293b", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legLeftY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 40, height: 18, backgroundColor: "#0f172a", borderRadius: "4px 8px 4px 4px", borderTop: "2px solid #ffffff" }} />
              </div>
              <div style={{ width: 36, height: 95, backgroundColor: "#1e293b", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legRightY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 40, height: 18, backgroundColor: "#0f172a", borderRadius: "4px 8px 4px 4px", borderTop: "2px solid #ffffff" }} />
              </div>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* IBU WARUNG (PEMILIK WARTEG TEDUH, CELEMEK & CENTONG NASI)  */}
        {/* ========================================================== */}
        {role === "ibu_warung" && (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            {/* HEAD GROUP */}
            <div
              style={{
                position: "absolute",
                top: 22,
                left: "50%",
                transform: `translateX(-50%) rotate(${headTilt}deg)`,
                transformOrigin: "bottom center",
                width: 150,
                height: 160,
                zIndex: 3,
              }}
            >
              {/* Sanggul Rambut Rumah Tangga Rapi */}
              <div style={{ position: "absolute", top: 35, left: -10, width: 45, height: 45, backgroundColor: "#475569", borderRadius: "50%", zIndex: 0 }} />
              <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", width: 135, height: 130, backgroundColor: "#475569", borderRadius: "50%", zIndex: 1 }} />

              {/* Wajah Keibuan Ramah Berseri */}
              <div
                style={{
                  position: "absolute",
                  top: 24,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 122,
                  height: 125,
                  backgroundColor: "#f5d0b5",
                  borderRadius: "50%",
                  zIndex: 2,
                  boxShadow: "0 4px 8px rgba(0,0,0,0.06)",
                }}
              >
                {/* Mata Tersenyum Tulus */}
                <div style={{ position: "absolute", top: 48, left: 24, display: "flex", gap: 36 }}>
                  <div style={{ width: 14, height: 6, borderTop: "3px solid #3d3534", borderRadius: "10px 10px 0 0" }} />
                  <div style={{ width: 14, height: 6, borderTop: "3px solid #3d3534", borderRadius: "10px 10px 0 0" }} />
                </div>
                {/* Pipi Merona Hangat */}
                <div style={{ position: "absolute", top: 60, left: 14, width: 22, height: 14, backgroundColor: "rgba(239, 68, 68, 0.35)", borderRadius: "50%" }} />
                <div style={{ position: "absolute", top: 60, right: 14, width: 22, height: 14, backgroundColor: "rgba(239, 68, 68, 0.35)", borderRadius: "50%" }} />
                {/* Senyum Terbuka Teduh */}
                <div style={{ position: "absolute", bottom: 22, left: "50%", transform: "translateX(-50%)", width: 22, height: 12, backgroundColor: "#b91c1c", borderRadius: "0 0 16px 16px", border: "2px solid #3d3534", overflow: "hidden" }}>
                  <div style={{ width: 16, height: 5, backgroundColor: "#ffffff", margin: "0 auto", borderRadius: "0 0 3px 3px" }} />
                </div>
              </div>
            </div>

            {/* TORSO: Baju Santai & Celemek Warteg Kotak-Kotak */}
            <div style={{ position: "absolute", top: 165, left: "50%", transform: "translateX(-50%)", width: 130, height: 155, backgroundColor: "#fca5a5", borderRadius: "14px 14px 4px 4px", zIndex: 2 }}>
              {/* Celemek Masak Hijau Sage */}
              <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", width: 95, height: 135, backgroundColor: "#84cc16", borderRadius: "8px 8px 4px 4px", border: "2px solid #65a30d" }}>
                {/* Kantong Celemek Kotak */}
                <div style={{ width: 60, height: 45, backgroundColor: "#65a30d", margin: "20px auto 0", borderRadius: 4, border: "1px dashed #ffffff" }} />
              </div>
            </div>

            {/* ARMS & CENTONG KAYU */}
            <div style={{ position: "absolute", top: 175, left: 32, width: 22, height: 75, backgroundColor: "#fca5a5", borderRadius: 10, zIndex: 1 }} />
            
            <div style={{ position: "absolute", top: 175, right: 20, width: 75, height: 95, zIndex: 4 }}>
              <div style={{ width: 22, height: 75, backgroundColor: "#fca5a5", borderRadius: 10, transform: hideProps ? "rotate(0deg)" : "rotate(-20deg)" }} />
              {/* Centong Nasi Kayu Tradisional (Hanya jika tidak hideProps) */}
              {!hideProps && (
                <div style={{ position: "absolute", bottom: -8, right: -6, width: 12, height: 48, backgroundColor: "#b45309", borderRadius: 3, transform: "rotate(15deg)" }}>
                  <div style={{ position: "absolute", top: -14, left: -6, width: 24, height: 20, backgroundColor: "#d97706", borderRadius: "50% 50% 4px 4px" }} />
                </div>
              )}
            </div>

            {/* LEGS: Daster Santai Panjang & Sandal */}
            <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 95, height: 105, display: "flex", justifyContent: "space-between", zIndex: 1 }}>
              <div style={{ width: 36, height: 95, backgroundColor: "#7c2d12", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legLeftY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 40, height: 14, backgroundColor: "#451a03", borderRadius: "4px 8px 4px 4px" }} />
              </div>
              <div style={{ width: 36, height: 95, backgroundColor: "#7c2d12", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legRightY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 40, height: 14, backgroundColor: "#451a03", borderRadius: "4px 8px 4px 4px" }} />
              </div>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* PEKERJA HARIAN (PAK JOKO - POLO SEDERHANA, AMPLOP DI DADA) */}
        {/* ========================================================== */}
        {role === "pekerja_harian" && (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            {/* HEAD GROUP */}
            <div
              style={{
                position: "absolute",
                top: 22,
                left: "50%",
                transform: `translateX(-50%) rotate(${headTilt}deg)`,
                transformOrigin: "bottom center",
                width: 150,
                height: 160,
                zIndex: 3,
              }}
            >
              {/* Rambut Pendek Rapi */}
              <div
                style={{
                  position: "absolute",
                  top: 2,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 135,
                  height: 110,
                  backgroundColor: "#1e293b",
                  borderRadius: "36px 36px 14px 14px",
                  zIndex: 1,
                }}
              />

              {/* Wajah Pria Pekerja Penuh Pikiran */}
              <div
                style={{
                  position: "absolute",
                  top: 24,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 124,
                  height: 125,
                  backgroundColor: "#f5d0b5",
                  borderRadius: "50%",
                  zIndex: 2,
                  boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
                }}
              >
                {/* Alis Sedikit Berkerut Khawatir */}
                <div style={{ position: "absolute", top: 44, left: 26, display: "flex", gap: 34 }}>
                  <div style={{ width: 16, height: 4, backgroundColor: "#334155", borderRadius: 2, transform: "rotate(10deg)" }} />
                  <div style={{ width: 16, height: 4, backgroundColor: "#334155", borderRadius: 2, transform: "rotate(-10deg)" }} />
                </div>
                {/* Mata Khawatir / Lelah */}
                <div style={{ position: "absolute", top: 56, left: 28, display: "flex", gap: 36 }}>
                  {isBlinking ? (
                    <>
                      <div style={{ width: 14, height: 3, backgroundColor: "#334155", borderRadius: 2 }} />
                      <div style={{ width: 14, height: 3, backgroundColor: "#334155", borderRadius: 2 }} />
                    </>
                  ) : (
                    <>
                      <div style={{ width: 12, height: 12, backgroundColor: "#0f172a", borderRadius: "50%", position: "relative" }}>
                        <div style={{ position: "absolute", top: 2, left: 2, width: 4, height: 4, backgroundColor: "#ffffff", borderRadius: "50%" }} />
                      </div>
                      <div style={{ width: 12, height: 12, backgroundColor: "#0f172a", borderRadius: "50%", position: "relative" }}>
                        <div style={{ position: "absolute", top: 2, left: 2, width: 4, height: 4, backgroundColor: "#ffffff", borderRadius: "50%" }} />
                      </div>
                    </>
                  )}
                </div>
                {/* Hidung */}
                <div style={{ position: "absolute", top: 74, left: "50%", transform: "translateX(-50%)", width: 6, height: 10, backgroundColor: "#e2b89b", borderRadius: "0 0 3px 3px" }} />
                {/* Mulut Sedih / Tertutup Rapat (Senyum Lembut saat proud) */}
                {isProud ? (
                  <div style={{ position: "absolute", bottom: 22, left: "50%", transform: "translateX(-50%)", width: 18, height: 6, borderBottom: "3px solid #64748b", borderRadius: "0 0 10px 10px" }} />
                ) : (
                  <div style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)", width: 18, height: 4, borderTop: "3px solid #64748b", borderRadius: "10px 10px 0 0" }} />
                )}
              </div>
            </div>

            {/* TORSO: Kaos Berkerah / Kemeja Biru Keabuan */}
            <div style={{ position: "absolute", top: 165, left: "50%", transform: "translateX(-50%)", width: 128, height: 155, backgroundColor: "#475569", borderRadius: "14px 14px 4px 4px", zIndex: 2 }}>
              {/* Kerah Kemeja */}
              <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 70, height: 26, display: "flex", justifyContent: "space-between" }}>
                <div style={{ width: 26, height: 20, backgroundColor: "#334155", clipPath: "polygon(0 0, 100% 0, 70% 100%, 0 70%)" }} />
                <div style={{ width: 26, height: 20, backgroundColor: "#334155", clipPath: "polygon(0 0, 100% 0, 100% 70%, 30% 100%)" }} />
              </div>
            </div>

            {/* ARMS: Tangan Memegang Amplop Putih Kondangan */}
            <div style={{ position: "absolute", top: 175, left: 30, width: 22, height: 75, backgroundColor: "#334155", borderRadius: 10, zIndex: 1 }} />
            
            <div style={{ position: "absolute", top: 178, right: 18, width: 85, height: 95, zIndex: 4 }}>
              <div style={{ width: 22, height: 75, backgroundColor: "#334155", borderRadius: 10, transform: "rotate(-25deg)" }} />
              {/* Amplop Putih Kondangan Bergaris Emas */}
              <div
                style={{
                  position: "absolute",
                  top: 35,
                  right: -8,
                  width: 52,
                  height: 34,
                  backgroundColor: "#ffffff",
                  border: "2px solid #94a3b8",
                  borderRadius: 4,
                  boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: "rotate(8deg)",
                }}
              >
                <div style={{ width: 44, height: 2, backgroundColor: "#e2e8f0" }} />
                <div style={{ position: "absolute", top: 4, width: 10, height: 10, borderBottom: "2px solid #ca8a04", borderRight: "2px solid #ca8a04", transform: "rotate(45deg)" }} />
              </div>
            </div>

            {/* LEGS: Celana Katun Cokelat Tua */}
            <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 95, height: 105, display: "flex", justifyContent: "space-between", zIndex: 1 }}>
              <div style={{ width: 36, height: 95, backgroundColor: "#334155", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legLeftY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 40, height: 16, backgroundColor: "#1e293b", borderRadius: "4px 8px 4px 4px" }} />
              </div>
              <div style={{ width: 36, height: 95, backgroundColor: "#334155", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legRightY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 40, height: 16, backgroundColor: "#1e293b", borderRadius: "4px 8px 4px 4px" }} />
              </div>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* ISTRI PEKERJA (DASTER RUMAHAN SANTUS, BUKU CATATAN BELANJA) */}
        {/* ========================================================== */}
        {role === "istri_pekerja" && (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            {/* HEAD GROUP */}
            <div
              style={{
                position: "absolute",
                top: 22,
                left: "50%",
                transform: `translateX(-50%) rotate(${headTilt}deg)`,
                transformOrigin: "bottom center",
                width: 150,
                height: 160,
                zIndex: 3,
              }}
            >
              {/* Kuncir Rambut / Jepit Belakang */}
              <div style={{ position: "absolute", top: 38, left: -8, width: 38, height: 38, backgroundColor: "#334155", borderRadius: "50%", zIndex: 0 }} />
              <div style={{ position: "absolute", top: 8, left: "50%", transform: "translateX(-50%)", width: 132, height: 125, backgroundColor: "#334155", borderRadius: "50%", zIndex: 1 }} />

              {/* Wajah Keibuan Lelah dan Cemas */}
              <div
                style={{
                  position: "absolute",
                  top: 24,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 120,
                  height: 122,
                  backgroundColor: "#f5d0b5",
                  borderRadius: "50%",
                  zIndex: 2,
                  boxShadow: "0 4px 8px rgba(0,0,0,0.06)",
                }}
              >
                {/* Mata Prihatin */}
                <div style={{ position: "absolute", top: 50, left: 24, display: "flex", gap: 36 }}>
                  {isBlinking ? (
                    <>
                      <div style={{ width: 12, height: 3, backgroundColor: "#334155", borderRadius: 2 }} />
                      <div style={{ width: 12, height: 3, backgroundColor: "#334155", borderRadius: 2 }} />
                    </>
                  ) : (
                    <>
                      <div style={{ width: 10, height: 10, backgroundColor: "#334155", borderRadius: "50%" }} />
                      <div style={{ width: 10, height: 10, backgroundColor: "#334155", borderRadius: "50%" }} />
                    </>
                  )}
                </div>
                {/* Alis Lembut Melengkung Cemas */}
                <div style={{ position: "absolute", top: 40, left: 22, display: "flex", gap: 34 }}>
                  <div style={{ width: 16, height: 4, borderTop: "2px solid #475569", borderRadius: "8px 8px 0 0", transform: "rotate(-10deg)" }} />
                  <div style={{ width: 16, height: 4, borderTop: "2px solid #475569", borderRadius: "8px 8px 0 0", transform: "rotate(10deg)" }} />
                </div>
                {/* Mulut Mengatup Lembut (Senyum Lembut saat proud) */}
                {isProud ? (
                  <div style={{ position: "absolute", bottom: 22, left: "50%", transform: "translateX(-50%)", width: 16, height: 6, borderBottom: "2px solid #e11d48", borderRadius: "0 0 8px 8px" }} />
                ) : (
                  <div style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)", width: 16, height: 3, backgroundColor: "#94a3b8", borderRadius: 2 }} />
                )}
              </div>
            </div>

            {/* TORSO: Daster Batik Pastel */}
            <div style={{ position: "absolute", top: 165, left: "50%", transform: "translateX(-50%)", width: 128, height: 160, backgroundColor: "#fda4af", borderRadius: "14px 14px 4px 4px", zIndex: 2 }}>
              {/* Motif Batik Daun Pastel */}
              <div style={{ position: "absolute", top: 25, left: 20, width: 12, height: 12, backgroundColor: "#f43f5e", borderRadius: "50% 0 50% 0", opacity: 0.5 }} />
              <div style={{ position: "absolute", top: 65, right: 25, width: 14, height: 14, backgroundColor: "#f43f5e", borderRadius: "0 50% 0 50%", opacity: 0.5 }} />
              <div style={{ position: "absolute", top: 105, left: 35, width: 12, height: 12, backgroundColor: "#f43f5e", borderRadius: "50% 0 50% 0", opacity: 0.5 }} />
            </div>

            {/* ARMS: Memegang Buku Catatan Belanja */}
            <div style={{ position: "absolute", top: 175, left: 32, width: 22, height: 75, backgroundColor: "#fda4af", borderRadius: 10, zIndex: 1 }} />
            
            <div style={{ position: "absolute", top: 175, right: 18, width: 75, height: 95, zIndex: 4 }}>
              <div style={{ width: 22, height: 75, backgroundColor: "#fda4af", borderRadius: 10, transform: "rotate(-20deg)" }} />
              {/* Buku Catatan Belanja Mini */}
              <div style={{ position: "absolute", bottom: -6, right: -4, width: 36, height: 46, backgroundColor: "#0284c7", borderRadius: 3, border: "2px solid #0369a1", boxShadow: "0 3px 6px rgba(0,0,0,0.15)" }}>
                <div style={{ width: "100%", height: 6, backgroundColor: "#bae6fd" }} />
                <div style={{ margin: "6px auto 0", width: 24, height: 3, backgroundColor: "#ffffff" }} />
                <div style={{ margin: "4px auto 0", width: 24, height: 3, backgroundColor: "#ffffff" }} />
              </div>
            </div>

            {/* LEGS: Daster Panjang & Sandal */}
            <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 95, height: 105, display: "flex", justifyContent: "space-between", zIndex: 1 }}>
              <div style={{ width: 36, height: 95, backgroundColor: "#e11d48", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legLeftY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 40, height: 14, backgroundColor: "#881337", borderRadius: "4px 8px 4px 4px" }} />
              </div>
              <div style={{ width: 36, height: 95, backgroundColor: "#e11d48", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legRightY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 40, height: 14, backgroundColor: "#881337", borderRadius: "4px 8px 4px 4px" }} />
              </div>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* TUAN RUMAH HAJATAN (BATIK EMAS MEWAH, PECI HITAM, SENYUM)  */}
        {/* ========================================================== */}
        {role === "tuan_rumah" && (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            {/* HEAD GROUP */}
            <div
              style={{
                position: "absolute",
                top: 20,
                left: "50%",
                transform: `translateX(-50%) rotate(${headTilt}deg)`,
                transformOrigin: "bottom center",
                width: 150,
                height: 160,
                zIndex: 3,
              }}
            >
              {/* Peci Hitam Nasional / Kopiah */}
              <div
                style={{
                  position: "absolute",
                  top: -6,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 130,
                  height: 44,
                  backgroundColor: "#0f172a",
                  borderRadius: "6px 6px 2px 2px",
                  borderBottom: "2px solid #334155",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.25)",
                  zIndex: 3,
                }}
              />

              {/* Wajah Pria Formal Berwibawa */}
              <div
                style={{
                  position: "absolute",
                  top: 24,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 126,
                  height: 126,
                  backgroundColor: "#f5d0b5",
                  borderRadius: "50%",
                  zIndex: 2,
                  boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
                }}
              >
                {/* Mata Menyapa Tamu */}
                <div style={{ position: "absolute", top: 54, left: 26, display: "flex", gap: 36 }}>
                  {isBlinking ? (
                    <>
                      <div style={{ width: 14, height: 3, backgroundColor: "#1e293b", borderRadius: 2 }} />
                      <div style={{ width: 14, height: 3, backgroundColor: "#1e293b", borderRadius: 2 }} />
                    </>
                  ) : (
                    <>
                      <div style={{ width: 14, height: 14, backgroundColor: "#0f172a", borderRadius: "50%", position: "relative" }}>
                        <div style={{ position: "absolute", top: 2, left: 2, width: 5, height: 5, backgroundColor: "#ffffff", borderRadius: "50%" }} />
                      </div>
                      <div style={{ width: 14, height: 14, backgroundColor: "#0f172a", borderRadius: "50%", position: "relative" }}>
                        <div style={{ position: "absolute", top: 2, left: 2, width: 5, height: 5, backgroundColor: "#ffffff", borderRadius: "50%" }} />
                      </div>
                    </>
                  )}
                </div>
                {/* Mulut: Senyum Lebar Formal saat normal / idle, Cemas saat isShocked */}
                {isShocked ? (
                  <div
                    style={{
                      position: "absolute",
                      bottom: 22,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: 24,
                      height: 10,
                      borderRadius: "10px 10px 0 0",
                      borderTop: "3px solid #334155",
                      borderLeft: "2px solid #334155",
                      borderRight: "2px solid #334155",
                    }}
                  />
                ) : (
                  <div style={{ position: "absolute", bottom: 22, left: "50%", transform: "translateX(-50%)", width: 28, height: 14, backgroundColor: "#b91c1c", borderRadius: "0 0 20px 20px", border: "2px solid #334155", overflow: "hidden" }}>
                    <div style={{ width: 22, height: 6, backgroundColor: "#ffffff", margin: "0 auto", borderRadius: "0 0 3px 3px" }} />
                  </div>
                )}
              </div>
            </div>

            {/* TORSO: Kemeja Batik Emas & Cokelat Mewah */}
            <div style={{ position: "absolute", top: 165, left: "50%", transform: "translateX(-50%)", width: 134, height: 155, backgroundColor: "#78350f", borderRadius: "14px 14px 4px 4px", border: "2px solid #451a03", zIndex: 2 }}>
              {/* Kerah Batik */}
              <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 75, height: 26, display: "flex", justifyContent: "space-between" }}>
                <div style={{ width: 28, height: 22, backgroundColor: "#b45309", clipPath: "polygon(0 0, 100% 0, 70% 100%, 0 70%)" }} />
                <div style={{ width: 28, height: 22, backgroundColor: "#b45309", clipPath: "polygon(0 0, 100% 0, 100% 70%, 30% 100%)" }} />
              </div>
              {/* Motif Batik Gurdo / Parang Emas */}
              <div style={{ position: "absolute", top: 35, left: 20, width: 18, height: 18, backgroundColor: "#facc15", borderRadius: "50% 0", opacity: 0.8 }} />
              <div style={{ position: "absolute", top: 35, right: 20, width: 18, height: 18, backgroundColor: "#facc15", borderRadius: "0 50%", opacity: 0.8 }} />
              <div style={{ position: "absolute", top: 75, left: "50%", transform: "translateX(-50%)", width: 22, height: 22, backgroundColor: "#fef08a", borderRadius: "50%", opacity: 0.7 }} />
              <div style={{ position: "absolute", top: 110, left: 24, width: 16, height: 16, backgroundColor: "#facc15", borderRadius: "50% 0", opacity: 0.8 }} />
              <div style={{ position: "absolute", top: 110, right: 24, width: 16, height: 16, backgroundColor: "#facc15", borderRadius: "0 50%", opacity: 0.8 }} />
            </div>

            {/* ARMS: Tangan Salam / Menyambut Tamu */}
            <div style={{ position: "absolute", top: 175, left: 26, width: 24, height: 80, backgroundColor: "#78350f", borderRadius: 10, zIndex: 1 }} />
            <div style={{ position: "absolute", top: 175, right: 26, width: 24, height: 80, backgroundColor: "#78350f", borderRadius: 10, zIndex: 1 }} />

            {/* LEGS: Celana Hitam Pantofel Formal */}
            <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 100, height: 105, display: "flex", justifyContent: "space-between", zIndex: 1 }}>
              <div style={{ width: 38, height: 95, backgroundColor: "#0f172a", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legLeftY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 44, height: 18, backgroundColor: "#020617", borderRadius: "4px 8px 4px 4px", borderTop: "1px solid #64748b" }} />
              </div>
              <div style={{ width: 38, height: 95, backgroundColor: "#0f172a", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legRightY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 44, height: 18, backgroundColor: "#020617", borderRadius: "4px 8px 4px 4px", borderTop: "1px solid #64748b" }} />
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* 16. PENGENDARA MOTOR (HELM HALF-FACE, VISOR TERANGKAT, MASKER)     */}
        {/* ================================================================== */}
        {role === "pengendara_motor" && (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            {/* HEAD GROUP */}
            <div
              style={{
                position: "absolute",
                top: 20,
                left: "50%",
                transform: `translateX(-50%) rotate(${headTilt}deg)`,
                transformOrigin: "bottom center",
                width: 150,
                height: 160,
                zIndex: 3,
              }}
            >
              {/* Helm Half-Face Shell (Latar Belakang di Belakang Wajah) */}
              <div
                style={{
                  position: "absolute",
                  top: -10,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 142,
                  height: 120,
                  backgroundColor: "#0369a1",
                  borderRadius: "50% 50% 16px 16px",
                  border: "3px solid #075985",
                  boxShadow: "0 6px 14px rgba(0,0,0,0.25)",
                  zIndex: 1,
                }}
              />

              {/* Wajah di Dalam Bukaan Helm */}
              <div
                style={{
                  position: "absolute",
                  top: 24,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 118,
                  height: 114,
                  backgroundColor: "#f5d0b5",
                  borderRadius: "50%",
                  zIndex: 2,
                }}
              >
                {/* Alis Ekspresif */}
                <div style={{ position: "absolute", top: 32, left: 24, display: "flex", gap: 32 }}>
                  <div style={{ width: 16, height: 3, backgroundColor: "#0f172a", borderRadius: 2 }} />
                  <div style={{ width: 16, height: 3, backgroundColor: "#0f172a", borderRadius: 2 }} />
                </div>

                {/* Mata Ramah / Lelah di Lampu Merah */}
                <div style={{ position: "absolute", top: 42, left: 24, display: "flex", gap: 32 }}>
                  {isBlinking ? (
                    <>
                      <div style={{ width: 14, height: 3, backgroundColor: "#1e293b", borderRadius: 2 }} />
                      <div style={{ width: 14, height: 3, backgroundColor: "#1e293b", borderRadius: 2 }} />
                    </>
                  ) : (
                    <>
                      {/* Lengkungan Mata Ramah */}
                      <div style={{ width: 16, height: 8, borderTop: "3.5px solid #0f172a", borderRadius: "10px 10px 0 0" }} />
                      <div style={{ width: 16, height: 8, borderTop: "3.5px solid #0f172a", borderRadius: "10px 10px 0 0" }} />
                    </>
                  )}
                </div>

                {/* Hidung Kecil */}
                <div
                  style={{
                    position: "absolute",
                    top: 56,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 6,
                    height: 8,
                    backgroundColor: "#e2b89d",
                    borderRadius: 3,
                  }}
                />

                {/* Masker Medis / Kain Biru Muda Menutupi Hidung & Mulut */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 10,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 78,
                    height: 44,
                    backgroundColor: "#bae6fd",
                    border: "2px solid #7dd3fc",
                    borderRadius: "8px 8px 18px 18px",
                    boxShadow: "0 3px 6px rgba(0,0,0,0.1)",
                    zIndex: 5,
                  }}
                >
                  {/* Lipatan Masker Medis */}
                  <div style={{ position: "absolute", top: 12, left: 10, right: 10, height: 2, backgroundColor: "#93c5fd" }} />
                  <div style={{ position: "absolute", top: 24, left: 10, right: 10, height: 2, backgroundColor: "#93c5fd" }} />
                  {/* Tali Masker ke Telinga */}
                  <div style={{ position: "absolute", top: 12, left: -14, width: 16, height: 2, backgroundColor: "#cbd5e1" }} />
                  <div style={{ position: "absolute", top: 12, right: -14, width: 16, height: 2, backgroundColor: "#cbd5e1" }} />
                </div>
              </div>

              {/* Kubah Depan Helm & Visor Bening (Di Atas Kening) */}
              <div
                style={{
                  position: "absolute",
                  top: -10,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 142,
                  height: 48,
                  backgroundColor: "#0369a1",
                  borderRadius: "50% 50% 8px 8px",
                  border: "3px solid #075985",
                  borderBottom: "none",
                  zIndex: 4,
                }}
              >
                {/* Garis Aksen Putih Helm */}
                <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", width: 110, height: 6, backgroundColor: "#ffffff", borderRadius: 3, opacity: 0.85 }} />
                {/* Kaca Visor Terangkat di Dahi */}
                <div
                  style={{
                    position: "absolute",
                    bottom: -6,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 124,
                    height: 12,
                    backgroundColor: "rgba(56, 189, 248, 0.65)",
                    border: "1.5px solid #0284c7",
                    borderRadius: "4px 4px 10px 10px",
                  }}
                />
              </div>
            </div>

            {/* TORSO: Jaket Kasual Parka Biru / Hijau */}
            <div style={{ position: "absolute", top: 165, left: "50%", transform: "translateX(-50%)", width: 132, height: 155, backgroundColor: "#0284c7", borderRadius: "14px 14px 4px 4px", border: "2px solid #0369a1", zIndex: 2 }}>
              {/* Resleting Depan */}
              <line x1="66" y1="0" x2="66" y2="155" stroke="#38bdf8" strokeWidth="3" />
              {/* Saku Dada */}
              <rect x="20" y="45" width="28" height="24" rx="3" fill="#0369a1" />
              <rect x="84" y="45" width="28" height="24" rx="3" fill="#0369a1" />
            </div>

            {/* ARMS: Mengangkat Jempol / Menunjuk */}
            <div style={{ position: "absolute", top: 175, left: 24, width: 22, height: 80, backgroundColor: "#0284c7", borderRadius: 10, zIndex: 1 }} />
            <div style={{ position: "absolute", top: 175, right: 24, width: 22, height: 80, backgroundColor: "#0284c7", borderRadius: 10, zIndex: 1 }}>
              {/* Jempol Terangkat Ramah */}
              <div style={{ position: "absolute", bottom: -6, right: -4, width: 14, height: 18, backgroundColor: "#f5d0b5", borderRadius: 4 }} />
            </div>

            {/* LEGS: Celana Jeans Gelap & Sepatu */}
            <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 100, height: 125, display: "flex", justifyContent: "space-between", zIndex: 1 }}>
              <div style={{ width: 38, height: 118, backgroundColor: "#1e293b", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legLeftY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 44, height: 18, backgroundColor: "#64748b", borderTop: "2px solid #ffffff", borderRadius: "4px 8px 4px 4px" }} />
              </div>
              <div style={{ width: 38, height: 118, backgroundColor: "#1e293b", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legRightY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 44, height: 18, backgroundColor: "#64748b", borderTop: "2px solid #ffffff", borderRadius: "4px 8px 4px 4px" }} />
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* 17. BAPAK MOTOR (HELM RETRO KREM, JAKET COKELAT, JAS HUJAN)        */}
        {/* ================================================================== */}
        {role === "bapak_motor" && (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            {/* HEAD GROUP */}
            <div
              style={{
                position: "absolute",
                top: 20,
                left: "50%",
                transform: `translateX(-50%) rotate(${headTilt}deg)`,
                transformOrigin: "bottom center",
                width: 150,
                height: 160,
                zIndex: 3,
              }}
            >
              {/* Helm Retro Klasik Krem - Shell Belakang */}
              <div
                style={{
                  position: "absolute",
                  top: -8,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 138,
                  height: 115,
                  backgroundColor: "#fef3c7",
                  borderRadius: "50% 50% 10px 10px",
                  border: "3px solid #d97706",
                  zIndex: 1,
                }}
              />

              {/* Wajah Bapak Bijak & Ramah */}
              <div
                style={{
                  position: "absolute",
                  top: 24,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 118,
                  height: 114,
                  backgroundColor: "#f5d0b5",
                  borderRadius: "50%",
                  zIndex: 2,
                }}
              >
                {/* Mata Hangat & Kerutan Halus */}
                <div style={{ position: "absolute", top: 44, left: 24, display: "flex", gap: 34 }}>
                  <div style={{ width: 14, height: 8, borderTop: "3px solid #1e293b", borderRadius: "8px 8px 0 0" }} />
                  <div style={{ width: 14, height: 8, borderTop: "3px solid #1e293b", borderRadius: "8px 8px 0 0" }} />
                </div>
                {/* Senyum Hangat Tulus */}
                <div style={{ position: "absolute", bottom: 22, left: "50%", transform: "translateX(-50%)", width: 22, height: 8, borderBottom: "3px solid #78350f", borderRadius: "0 0 10px 10px" }} />
              </div>

              {/* Kubah Atas & Lis Helm Retro di Dahi */}
              <div
                style={{
                  position: "absolute",
                  top: -8,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 138,
                  height: 44,
                  backgroundColor: "#fef3c7",
                  borderRadius: "50% 50% 6px 6px",
                  border: "3px solid #d97706",
                  borderBottom: "none",
                  zIndex: 4,
                }}
              >
                <div style={{ position: "absolute", bottom: 4, left: 15, right: 15, height: 5, backgroundColor: "#b45309", borderRadius: 3 }} />
              </div>
            </div>

            {/* TORSO: Jaket Cokelat Hangat */}
            <div style={{ position: "absolute", top: 165, left: "50%", transform: "translateX(-50%)", width: 134, height: 155, backgroundColor: "#78350f", borderRadius: "14px 14px 4px 4px", border: "2px solid #451a03", zIndex: 2 }}>
              {/* Syal Hangat di Leher */}
              <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 80, height: 26, backgroundColor: "#d97706", borderRadius: 10 }} />
            </div>

            {/* ARMS: Mengulurkan Paket Jas Hujan Plastik */}
            <div style={{ position: "absolute", top: 175, left: 24, width: 22, height: 80, backgroundColor: "#78350f", borderRadius: 10, zIndex: 1 }} />
            <div style={{ position: "absolute", top: 175, right: 16, width: 26, height: 80, backgroundColor: "#78350f", borderRadius: 10, zIndex: 1 }}>
              {/* Paket Jas Hujan Plastik Oranye Darurat */}
              <div style={{ position: "absolute", bottom: -10, right: -18, width: 44, height: 32, backgroundColor: "#ea580c", border: "2px solid #c2410c", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: "8px", fontWeight: 900, color: "#ffffff", fontFamily: "Poppins" }}>JAS HUJAN</span>
              </div>
            </div>

            {/* LEGS: Celana Panjang Hangat & Sepatu Kulit Cokelat */}
            <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 100, height: 125, display: "flex", justifyContent: "space-between", zIndex: 1 }}>
              <div style={{ width: 38, height: 118, backgroundColor: "#57534e", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legLeftY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 44, height: 18, backgroundColor: "#9a3412", borderTop: "2px solid #fdba74", borderRadius: "4px 8px 4px 4px" }} />
              </div>
              <div style={{ width: 38, height: 118, backgroundColor: "#57534e", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legRightY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 44, height: 18, backgroundColor: "#9a3412", borderTop: "2px solid #fdba74", borderRadius: "4px 8px 4px 4px" }} />
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* 18. SOPIR ANGKOT (TOPI TRUCKER, HANDUK LEHER, KAOS SANTAI)         */}
        {/* ================================================================== */}
        {role === "sopir_angkot" && (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            {/* HEAD GROUP */}
            <div
              style={{
                position: "absolute",
                top: 20,
                left: "50%",
                transform: `translateX(-50%) rotate(${headTilt}deg)`,
                transformOrigin: "bottom center",
                width: 150,
                height: 160,
                zIndex: 3,
              }}
            >
              {/* Topi Trucker Santai */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 130,
                  height: 60,
                  backgroundColor: "#dc2626",
                  borderRadius: "30px 30px 4px 4px",
                  zIndex: 4,
                }}
              >
                {/* Pet Topi Depan */}
                <div style={{ position: "absolute", bottom: -4, right: -16, width: 60, height: 14, backgroundColor: "#991b1b", borderRadius: "0 8px 8px 0" }} />
              </div>

              {/* Wajah Ramah Sopir Angkot */}
              <div
                style={{
                  position: "absolute",
                  top: 26,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 122,
                  height: 122,
                  backgroundColor: "#f5d0b5",
                  borderRadius: "50%",
                  zIndex: 2,
                }}
              >
                {/* Mata Menyapa */}
                <div style={{ position: "absolute", top: 48, left: 26, display: "flex", gap: 36 }}>
                  <div style={{ width: 14, height: 14, backgroundColor: "#0f172a", borderRadius: "50%", position: "relative" }}>
                    <div style={{ position: "absolute", top: 2, left: 2, width: 4, height: 4, backgroundColor: "#ffffff", borderRadius: "50%" }} />
                  </div>
                  <div style={{ width: 14, height: 14, backgroundColor: "#0f172a", borderRadius: "50%", position: "relative" }}>
                    <div style={{ position: "absolute", top: 2, left: 2, width: 4, height: 4, backgroundColor: "#ffffff", borderRadius: "50%" }} />
                  </div>
                </div>
                {/* Senyum Lebar Spontan */}
                <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", width: 26, height: 12, backgroundColor: "#b91c1c", borderRadius: "0 0 16px 16px", overflow: "hidden" }}>
                  <div style={{ width: 20, height: 5, backgroundColor: "#ffffff", margin: "0 auto", borderRadius: "0 0 2px 2px" }} />
                </div>
              </div>
            </div>

            {/* TORSO: Kaos Santai Oranye & Handuk Putih Melingkar di Leher */}
            <div style={{ position: "absolute", top: 165, left: "50%", transform: "translateX(-50%)", width: 132, height: 155, backgroundColor: "#ea580c", borderRadius: "14px 14px 4px 4px", border: "2px solid #c2410c", zIndex: 2 }}>
              {/* Handuk Kecil Putih Khas Sopir */}
              <div style={{ position: "absolute", top: -8, left: 20, width: 30, height: 70, backgroundColor: "#f8fafc", borderRadius: 8, boxShadow: "0 2px 5px rgba(0,0,0,0.15)" }} />
              <div style={{ position: "absolute", top: -8, right: 20, width: 30, height: 70, backgroundColor: "#f8fafc", borderRadius: 8, boxShadow: "0 2px 5px rgba(0,0,0,0.15)" }} />
            </div>

            {/* ARMS: Tangan Melambai Memberi Jalan */}
            <div style={{ position: "absolute", top: 175, left: 24, width: 22, height: 80, backgroundColor: "#ea580c", borderRadius: 10, zIndex: 1 }} />
            <div style={{ position: "absolute", top: 160, right: 18, width: 24, height: 85, backgroundColor: "#ea580c", borderRadius: 10, transform: "rotate(-25deg)", zIndex: 1 }}>
              {/* Tangan Terbuka Melambai Silakan Lewat */}
              <div style={{ position: "absolute", top: -14, left: 0, width: 26, height: 20, backgroundColor: "#f5d0b5", borderRadius: "8px 8px 4px 4px" }} />
            </div>

            {/* LEGS: Celana Jeans */}
            <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 100, height: 125, display: "flex", justifyContent: "space-between", zIndex: 1 }}>
              <div style={{ width: 38, height: 118, backgroundColor: "#0284c7", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legLeftY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 44, height: 18, backgroundColor: "#0f172a", borderTop: "2px solid #38bdf8", borderRadius: "4px 8px 4px 4px" }} />
              </div>
              <div style={{ width: 38, height: 118, backgroundColor: "#0284c7", borderRadius: "4px 4px 6px 6px", transform: `translateY(${-legRightY}px)`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: -2, width: 44, height: 18, backgroundColor: "#0f172a", borderTop: "2px solid #38bdf8", borderRadius: "4px 8px 4px 4px" }} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
