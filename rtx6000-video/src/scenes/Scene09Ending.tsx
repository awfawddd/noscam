/**
 * Scene 9 – Ending (4:00–4:20 | frames 7200–7800)
 * Cinematic RTX 6090 silhouette reveal, closing questions, fade out
 */
import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { NeonText } from "../components/ui/NeonText";
import { VoiceoverCaption } from "../components/VoiceoverCaption";
import { ParticleField } from "../components/ui/ParticleField";
import { LightStreaks } from "../components/ui/LightStreak";
import { GPUCloseupBG, CircuitBoardBG } from "../components/ui/ImageBackground";

// Abstract RTX 6090 silhouette — original geometry, no product render
const GPUSilhouette: React.FC<{ opacity: number; frame: number }> = ({ opacity, frame }) => {
  const pulse = Math.sin(frame * 0.05) * 0.15 + 0.85;
  const color = "#ea00d9";

  return (
    <div
      style={{
        position: "relative",
        width: 500,
        height: 280,
        opacity,
      }}
    >
      {/* GPU PCB base */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 60,
          right: 40,
          bottom: 60,
          border: `1px solid ${color}50`,
          borderRadius: 8,
          background: `linear-gradient(135deg, ${color}08 0%, transparent 50%, ${color}05 100%)`,
          boxShadow: `0 0 ${40 * pulse}px ${color}30, inset 0 0 20px ${color}08`,
        }}
      />

      {/* Cooler fan circles */}
      {[180, 320].map((x, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x - 50,
            top: 90,
            width: 100,
            height: 100,
            borderRadius: "50%",
            border: `1px solid ${color}30`,
            boxShadow: `0 0 ${20 * pulse}px ${color}20`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Inner circle */}
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              border: `1px solid ${color}20`,
              boxShadow: `0 0 ${12 * pulse}px ${color}20`,
            }}
          />
        </div>
      ))}

      {/* PCIe connector bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 80,
          right: 80,
          height: 20,
          background: `repeating-linear-gradient(
            90deg,
            ${color}30 0px,
            ${color}30 8px,
            transparent 8px,
            transparent 12px
          )`,
          borderRadius: 2,
        }}
      />

      {/* Display output ports */}
      <div
        style={{
          position: "absolute",
          right: 30,
          top: 90,
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            style={{
              width: 18,
              height: 8,
              background: `${color}20`,
              border: `1px solid ${color}40`,
              borderRadius: 2,
            }}
          />
        ))}
      </div>

      {/* Power connectors top */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 120,
          display: "flex",
          gap: 8,
        }}
      >
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            style={{
              width: 20,
              height: 16,
              background: `${color}12`,
              border: `1px solid ${color}30`,
              borderRadius: 3,
            }}
          />
        ))}
      </div>

      {/* Glow aura */}
      <div
        style={{
          position: "absolute",
          inset: -20,
          borderRadius: 16,
          background: `radial-gradient(ellipse at center, ${color}15 0%, transparent 60%)`,
          opacity: pulse,
        }}
      />

      {/* Model label */}
      <div
        style={{
          position: "absolute",
          bottom: -32,
          left: "50%",
          transform: "translateX(-50%)",
          color: `${color}90`,
          fontSize: 12,
          fontFamily: "'Courier New', monospace",
          letterSpacing: 3,
          whiteSpace: "nowrap",
          textShadow: `0 0 12px ${color}`,
        }}
      >
        RTX 6090 — FICTIONAL SILHOUETTE
      </div>
    </div>
  );
};

export const Scene09Ending: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalFrames = 600;

  // Silhouette reveal
  const silhouetteOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const silhouetteScale = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 60 },
    from: 0.7,
    to: 1,
  });

  // Texts
  const titleOpacity = interpolate(frame, [20, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [40, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const questionOpacity = interpolate(frame, [70, 95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade to black at the end
  const fadeToBlack = interpolate(frame, [totalFrames - 40, totalFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dramatic radial sweep
  const sweepProgress = interpolate(frame, [0, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, background: "#010108", overflow: "hidden" }}>
      {/* Real GPU photo – dramatic cinematic blend */}
      <GPUCloseupBG opacity={0.55} />
      <CircuitBoardBG opacity={0.30} />
      {/* Radial glow reveal */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 50% 55%, #ea00d9${Math.round(sweepProgress * 0.1 * 255).toString(16).padStart(2, "0")} 0%, transparent 50%)`,
        }}
      />

      {/* Particles */}
      <ParticleField
        count={50}
        colors={["#ea00d9", "#00e5ff", "#ffffff"]}
        maxSize={2.5}
        speed={0.25}
      />

      <LightStreaks color="#ea00d9" />

      {/* HUD corners only */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {[
          { top: 24, left: 24, borderTop: "2px solid #ea00d960", borderLeft: "2px solid #ea00d960" },
          { top: 24, right: 24, borderTop: "2px solid #ea00d960", borderRight: "2px solid #ea00d960" },
          { bottom: 24, left: 24, borderBottom: "2px solid #ea00d960", borderLeft: "2px solid #ea00d960" },
          { bottom: 24, right: 24, borderBottom: "2px solid #ea00d960", borderRight: "2px solid #ea00d960" },
        ].map((style, i) => (
          <div
            key={i}
            style={{ position: "absolute", width: 28, height: 28, ...style }}
          />
        ))}
      </div>

      {/* Main content */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
          padding: "60px 80px",
        }}
      >
        {/* GPU Silhouette */}
        <div
          style={{
            transform: `scale(${silhouetteScale})`,
            marginBottom: 52,
          }}
        >
          <GPUSilhouette opacity={silhouetteOpacity} frame={frame} />
        </div>

        {/* RTX 6000 Series title */}
        <div style={{ opacity: titleOpacity, textAlign: "center", marginBottom: 8 }}>
          <NeonText
            color="#ea00d9"
            fontSize={72}
            fontWeight={900}
            letterSpacing={4}
            glowIntensity={1.5}
            fadeInStart={0}
            fadeInDuration={1}
          >
            RTX 6000 SERIES
          </NeonText>
        </div>

        {/* Subtitle */}
        <div
          style={{
            opacity: subtitleOpacity,
            display: "flex",
            gap: 20,
            marginBottom: 28,
            alignItems: "center",
          }}
        >
          {["6060", "6070", "6080", "6090"].map((model, i) => (
            <div
              key={model}
              style={{
                color: ["#00e5ff", "#69ff47", "#ff6d00", "#ea00d9"][i],
                fontSize: 20,
                fontWeight: 700,
                fontFamily: "'Arial', sans-serif",
                letterSpacing: 2,
                textShadow: `0 0 12px ${["#00e5ff", "#69ff47", "#ff6d00", "#ea00d9"][i]}`,
                opacity: interpolate(
                  frame,
                  [40 + i * 5, 58 + i * 5],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                ),
              }}
            >
              RTX {model}
            </div>
          ))}
        </div>

        {/* Divider */}
        <div
          style={{
            width: interpolate(frame, [55, 85], [0, 480], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            height: 1,
            background: "linear-gradient(90deg, transparent, #ea00d9, transparent)",
            boxShadow: "0 0 10px #ea00d960",
            marginBottom: 28,
          }}
        />

        {/* Tag: speculative */}
        <div
          style={{
            opacity: interpolate(frame, [60, 75], [0, 0.7], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            color: "#ea00d980",
            fontSize: 12,
            fontFamily: "'Courier New', monospace",
            letterSpacing: 3,
            marginBottom: 24,
          }}
        >
          ★ SPECULATIVE — PROJECTED — RUMORED — NOT CONFIRMED BY NVIDIA
        </div>

        {/* Final question */}
        <div style={{ opacity: questionOpacity, textAlign: "center" }}>
          <div
            style={{
              color: "#b0bec5",
              fontSize: 28,
              fontWeight: 300,
              fontFamily: "'Arial', sans-serif",
              letterSpacing: 2,
              marginBottom: 8,
            }}
          >
            A new era of GPUs?
          </div>
          <div
            style={{
              color: "#78909c",
              fontSize: 20,
              fontWeight: 300,
              fontFamily: "'Arial', sans-serif",
              letterSpacing: 1,
              fontStyle: "italic",
            }}
          >
            "Upgrade now… or wait for the future?"
          </div>
        </div>
      </div>

      {/* Fade to black */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#000000",
          opacity: fadeToBlack,
          pointerEvents: "none",
        }}
      />

      <VoiceoverCaption
        text='RTX 6000 Series — 6060 to 6090. A new era of GPUs? [VOICEOVER PLACEHOLDER]'
        showFrom={30}
        showUntil={480}
      />
    </div>
  );
};
