/**
 * Scene 3 – RTX 6000 Lineup Breakdown (0:40–1:20 | frames 1200–2400)
 * Animated 4-tier GPU card grid: 6060, 6070, 6080, 6090
 */
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { SceneBackground } from "../components/ui/SceneBackground";
import { NeonText } from "../components/ui/NeonText";
import { GPUCard } from "../components/GPUCard";
import { VoiceoverCaption } from "../components/VoiceoverCaption";
import { RTX_6000_LINEUP } from "../data/gpuData";
import { GPUCloseupBG, CircuitBoardBG } from "../components/ui/ImageBackground";

export const Scene03Lineup: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headerSlide = interpolate(frame, [0, 20], [-20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Disclaimer pulsing opacity
  const disclaimerOpacity = interpolate(
    frame,
    [50, 60],
    [0, 0.7],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div style={{ position: "absolute", inset: 0, background: "#030310", overflow: "hidden" }}>
      {/* GPU hardware photo layers */}
      <GPUCloseupBG opacity={0.28} />
      <CircuitBoardBG opacity={0.12} />
      <SceneBackground
        accentColor="#ea00d9"
        variant="tech"
        showParticles
        showDataStream={false}
        showHUD
        showLightStreaks
      />

      {/* Section label */}
      <div
        style={{
          position: "absolute",
          top: 40,
          left: "50%",
          transform: "translateX(-50%)",
          opacity: interpolate(frame, [5, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          color: "#ea00d980",
          fontSize: 11,
          fontFamily: "'Courier New', monospace",
          letterSpacing: 6,
          textTransform: "uppercase",
        }}
      >
        Chapter 02 — The Lineup
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "80px 80px 60px",
          gap: 28,
        }}
      >
        {/* Title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${headerSlide}px)`,
            textAlign: "center",
            flexShrink: 0,
          }}
        >
          <NeonText
            color="#ea00d9"
            fontSize={46}
            fontWeight={900}
            letterSpacing={2}
            glowIntensity={1.2}
            fadeInStart={0}
            fadeInDuration={1}
          >
            RTX 6000 Series — Full Lineup
          </NeonText>
          <div
            style={{
              color: "#78909c",
              fontSize: 16,
              fontFamily: "'Arial', sans-serif",
              marginTop: 8,
              opacity: interpolate(frame, [12, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            Four tiers. One AI-first generation. ★ All specs are speculative.
          </div>
        </div>

        {/* 4-card grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 20,
            width: "100%",
            flex: 1,
            minHeight: 0,
          }}
        >
          {RTX_6000_LINEUP.map((gpu, idx) => (
            <GPUCard
              key={gpu.model}
              gpu={gpu}
              fadeInStart={20 + idx * 15}
              index={idx}
              compact={false}
            />
          ))}
        </div>

        {/* Speculative disclaimer banner */}
        <div
          style={{
            opacity: disclaimerOpacity,
            background: "#ea00d912",
            border: "1px solid #ea00d930",
            borderRadius: 8,
            padding: "8px 24px",
            flexShrink: 0,
          }}
        >
          <p
            style={{
              color: "#ea00d9aa",
              fontSize: 11,
              fontFamily: "'Courier New', monospace",
              letterSpacing: 1.5,
              margin: 0,
              textAlign: "center",
            }}
          >
            ★ ALL RTX 6000 SPECIFICATIONS ARE SPECULATIVE / PROJECTED / RUMORED — NOT CONFIRMED BY NVIDIA
          </p>
        </div>
      </div>

      <VoiceoverCaption
        text="The RTX 6000 series is expected to span four tiers — each designed to dominate its segment. [VOICEOVER PLACEHOLDER]"
        showFrom={60}
        showUntil={1150}
      />
    </div>
  );
};
