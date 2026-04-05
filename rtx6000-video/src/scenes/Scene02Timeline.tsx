/**
 * Scene 2 – Evolution Timeline (0:15–0:40 | frames 450–1200)
 * Animated generational timeline from RTX 2000 to RTX 6000
 */
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { SceneBackground } from "../components/ui/SceneBackground";
import { NeonText } from "../components/ui/NeonText";
import { Timeline } from "../components/Timeline";
import { VoiceoverCaption } from "../components/VoiceoverCaption";
import { GPU_GENERATIONS } from "../data/gpuData";
import { CircuitBoardBG } from "../components/ui/ImageBackground";

export const Scene02Timeline: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleSlide = interpolate(frame, [0, 20], [-30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const contentOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, background: "#030310", overflow: "hidden" }}>
      <CircuitBoardBG opacity={0.15} />
      <SceneBackground
        accentColor="#4fc3f7"
        variant="default"
        showParticles
        showDataStream={false}
        showHUD
        showLightStreaks
      />

      {/* Section label top */}
      <div
        style={{
          position: "absolute",
          top: 40,
          left: "50%",
          transform: "translateX(-50%)",
          opacity: interpolate(frame, [5, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          color: "#4fc3f780",
          fontSize: 11,
          fontFamily: "'Courier New', monospace",
          letterSpacing: 6,
          textTransform: "uppercase",
        }}
      >
        Chapter 01 — GPU Evolution
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 48,
          padding: "0 80px",
        }}
      >
        {/* Title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleSlide}px)`,
            textAlign: "center",
          }}
        >
          <NeonText
            color="#4fc3f7"
            fontSize={52}
            fontWeight={800}
            letterSpacing={2}
            glowIntensity={1.1}
            fadeInStart={0}
            fadeInDuration={1}
          >
            A Decade of GPU Evolution
          </NeonText>
          <div
            style={{
              color: "#78909c",
              fontSize: 18,
              fontFamily: "'Arial', sans-serif",
              marginTop: 10,
              letterSpacing: 1,
              opacity: interpolate(frame, [10, 25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            From first-gen ray tracing to a fully AI-driven era
          </div>
        </div>

        {/* Timeline component */}
        <div
          style={{
            opacity: contentOpacity,
            width: "100%",
          }}
        >
          <Timeline generations={GPU_GENERATIONS} fadeInStart={20} />
        </div>

        {/* Bottom note */}
        <div
          style={{
            opacity: interpolate(frame, [60, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            display: "flex",
            gap: 32,
            alignItems: "center",
          }}
        >
          {[
            { label: "2018", text: "Turing" },
            { label: "2020", text: "Ampere" },
            { label: "2022", text: "Ada Lovelace" },
            { label: "2025", text: "Blackwell" },
            { label: "2027*", text: "Next-Gen?", speculative: true },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                textAlign: "center",
                opacity: item.speculative ? 0.6 : 1,
              }}
            >
              <div
                style={{
                  color: item.speculative ? "#ea00d9" : "#546e7a",
                  fontSize: 11,
                  fontFamily: "'Courier New', monospace",
                  letterSpacing: 1,
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  color: item.speculative ? "#ea00d9aa" : "#37474f",
                  fontSize: 10,
                  fontFamily: "'Arial', sans-serif",
                }}
              >
                {item.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      <VoiceoverCaption
        text="From the first ray traced triangle to a fully AI-driven pipeline — this is the evolution. [VOICEOVER PLACEHOLDER]"
        showFrom={30}
        showUntil={720}
      />
    </div>
  );
};
