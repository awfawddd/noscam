/**
 * Scene 5 – Comparison with Older Generations (2:00–2:40 | frames 3600–4800)
 * Animated split-screen comparisons + data table
 */
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { SceneBackground } from "../components/ui/SceneBackground";
import { NeonText } from "../components/ui/NeonText";
import { ComparisonTable } from "../components/ComparisonTable";
import { VoiceoverCaption } from "../components/VoiceoverCaption";
import { COMPARISON_TABLE } from "../data/gpuData";
import { GlowBorder } from "../components/ui/GlowBorder";
import { TechAbstractBG, GPUCloseupBG } from "../components/ui/ImageBackground";

interface SplitComparisonProps {
  leftGen: string;
  rightGen: string;
  leftDesc: string;
  rightDesc: string;
  leftColor: string;
  rightColor: string;
  fadeInStart: number;
}

const SplitComparison: React.FC<SplitComparisonProps> = ({
  leftGen, rightGen, leftDesc, rightDesc, leftColor, rightColor, fadeInStart,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [fadeInStart, fadeInStart + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leftSlide = interpolate(frame, [fadeInStart, fadeInStart + 25], [-30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightSlide = interpolate(frame, [fadeInStart, fadeInStart + 25], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ opacity, display: "flex", gap: 8, alignItems: "stretch" }}>
      {/* Left gen */}
      <GlowBorder
        color={leftColor}
        borderRadius={10}
        padding="16px 20px"
        glowSize={10}
        fadeInStart={0}
        fadeInDuration={1}
        style={{
          flex: 1,
          transform: `translateX(${leftSlide}px)`,
          opacity: 0.7,
        }}
      >
        <div style={{ color: leftColor, fontSize: 18, fontWeight: 700, marginBottom: 8, fontFamily: "'Arial', sans-serif", letterSpacing: 1 }}>
          {leftGen}
        </div>
        <div style={{ color: "#78909c", fontSize: 12, fontFamily: "'Arial', sans-serif", lineHeight: 1.5 }}>
          {leftDesc}
        </div>
      </GlowBorder>

      {/* VS divider */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          width: 40,
        }}
      >
        <div
          style={{
            color: "#546e7a",
            fontSize: 11,
            fontFamily: "'Courier New', monospace",
            letterSpacing: 1,
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
          }}
        >
          VS
        </div>
      </div>

      {/* Right gen (RTX 6000) */}
      <GlowBorder
        color={rightColor}
        borderRadius={10}
        padding="16px 20px"
        glowSize={14}
        fadeInStart={0}
        fadeInDuration={1}
        style={{
          flex: 1,
          transform: `translateX(${rightSlide}px)`,
        }}
      >
        <div style={{ color: rightColor, fontSize: 18, fontWeight: 700, marginBottom: 8, fontFamily: "'Arial', sans-serif", letterSpacing: 1 }}>
          {rightGen}
        </div>
        <div style={{ color: "#90a4ae", fontSize: 12, fontFamily: "'Arial', sans-serif", lineHeight: 1.5, marginBottom: 6 }}>
          {rightDesc}
        </div>
        <div
          style={{
            display: "inline-block",
            background: `${rightColor}18`,
            border: `1px solid ${rightColor}40`,
            borderRadius: 4,
            padding: "2px 8px",
            color: `${rightColor}aa`,
            fontSize: 9,
            fontFamily: "'Courier New', monospace",
            letterSpacing: 1,
          }}
        >
          PROJECTED
        </div>
      </GlowBorder>
    </div>
  );
};

export const Scene05Comparison: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tableOpacity = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, background: "#020210", overflow: "hidden" }}>
      <TechAbstractBG opacity={0.45} />
      <GPUCloseupBG opacity={0.25} />
      <SceneBackground
        accentColor="#ff6d00"
        variant="default"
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
          color: "#ff6d0080",
          fontSize: 11,
          fontFamily: "'Courier New', monospace",
          letterSpacing: 6,
          textTransform: "uppercase",
        }}
      >
        Chapter 04 — Generations Compared
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "80px 80px 40px",
          gap: 20,
        }}
      >
        {/* Title */}
        <div style={{ opacity: titleOpacity, textAlign: "center", flexShrink: 0 }}>
          <NeonText
            color="#ff6d00"
            fontSize={44}
            fontWeight={800}
            letterSpacing={1}
            glowIntensity={1.1}
            fadeInStart={0}
            fadeInDuration={1}
          >
            RTX 6000 vs. Every Generation
          </NeonText>
          <div
            style={{
              color: "#78909c",
              fontSize: 15,
              fontFamily: "'Arial', sans-serif",
              marginTop: 8,
              opacity: interpolate(frame, [12, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            Brute force → AI-assisted → AI-first. The shift is real.
          </div>
        </div>

        {/* Split comparisons */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            width: "100%",
            flex: "0 0 auto",
          }}
        >
          <SplitComparison
            leftGen="RTX 3000"
            leftDesc="Brute-force rasterization with early DLSS. Power-hungry, impressive raw performance."
            leftColor="#81c784"
            rightGen="RTX 6000 (Projected)"
            rightDesc="AI-assisted rendering replaces traditional pipelines. Neural frames dominate."
            rightColor="#ea00d9"
            fadeInStart={20}
          />
          <SplitComparison
            leftGen="RTX 4000"
            leftDesc="Introduces AI Frame Generation (DLSS 3). Efficiency-focused Ada architecture."
            leftColor="#ffb74d"
            rightGen="RTX 6000 (Projected)"
            rightDesc="AI moves from frame insertion to full predictive rendering pipelines."
            rightColor="#ea00d9"
            fadeInStart={38}
          />
          <SplitComparison
            leftGen="RTX 5000"
            leftDesc="Multi-frame generation, transformer-based upscaling, neural shading refinement."
            leftColor="#f06292"
            rightGen="RTX 6000 (Projected)"
            rightDesc="The transformation: AI at every stage, from geometry to final pixel output."
            rightColor="#ea00d9"
            fadeInStart={56}
          />
        </div>

        {/* Comparison table */}
        <div style={{ opacity: tableOpacity, width: "100%", flexShrink: 0 }}>
          <ComparisonTable
            rows={COMPARISON_TABLE}
            fadeInStart={80}
            accentColor="#ea00d9"
          />
        </div>
      </div>

      <VoiceoverCaption
        text="Looking back, every generation solved a different problem. The 6000 series may solve them all at once. [VOICEOVER PLACEHOLDER]"
        showFrom={30}
        showUntil={1150}
      />
    </div>
  );
};
