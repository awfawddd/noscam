/**
 * Scene 1 – Hook (0:00–0:15 | frames 0–450)
 * Fast montage feel, intro text, dramatic opening
 */
import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { SceneBackground } from "../components/ui/SceneBackground";
import { NeonText } from "../components/ui/NeonText";
import { VoiceoverCaption } from "../components/VoiceoverCaption";
import { ParticleField } from "../components/ui/ParticleField";
import { CircuitBoardBG, GPUCloseupBG } from "../components/ui/ImageBackground";

// Abstract "GPU render" block — no real product art
const AbstractGPUVisual: React.FC<{ frame: number; color: string; x: number; y: number; size: number; delay: number }> = ({
  frame, color, x, y, size, delay,
}) => {
  const f = frame - delay;
  const opacity = interpolate(f, [0, 10, 35, 40], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(f, [0, 10], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = Math.sin(frame * 0.1 + delay) * 0.1 + 0.9;

  const rows = Math.floor(size / 18);
  const cols = Math.floor(size / 10);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size * 0.6,
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: "center",
      }}
    >
      {/* Abstract circuit board grid */}
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const bright = Math.random() > 0.7;
          return (
            <div
              key={`${r}-${c}`}
              style={{
                position: "absolute",
                left: c * 10,
                top: r * 18,
                width: 8,
                height: 2,
                background: bright
                  ? `linear-gradient(90deg, ${color}, ${color}00)`
                  : `${color}20`,
                opacity: bright ? pulse : 0.15,
                boxShadow: bright ? `0 0 4px ${color}` : undefined,
              }}
            />
          );
        })
      )}
      {/* Border */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          border: `1px solid ${color}40`,
          borderRadius: 4,
          boxShadow: `0 0 20px ${color}30`,
        }}
      />
      {/* Label */}
      <div
        style={{
          position: "absolute",
          bottom: -20,
          left: "50%",
          transform: "translateX(-50%)",
          color: `${color}80`,
          fontSize: 10,
          fontFamily: "'Courier New', monospace",
          letterSpacing: 2,
          whiteSpace: "nowrap",
        }}
      >
        GPU MODULE
      </div>
    </div>
  );
};

// Flash frame for montage effect
const FlashFrame: React.FC<{ frame: number; at: number }> = ({ frame, at }) => {
  const opacity = interpolate(frame, [at, at + 2, at + 5], [0, 0.8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "white",
        opacity,
        pointerEvents: "none",
        zIndex: 50,
      }}
    />
  );
};

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Central title appears around frame 15
  const titleOpacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleScale = spring({
    frame: frame - 15,
    fps,
    config: { damping: 12, stiffness: 120 },
    from: 1.15,
    to: 1,
  });

  const subtitleOpacity = interpolate(frame, [30, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleSlide = interpolate(frame, [30, 50], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Series label reveal
  const lineExpand = interpolate(frame, [20, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Vignette overlay increases drama
  const vignetteOpacity = interpolate(frame, [0, 30], [1, 0.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, background: "#02020a", overflow: "hidden" }}>
      {/* Real photo layers – cinematic blend */}
      <CircuitBoardBG opacity={0.18} />
      <GPUCloseupBG opacity={0.22} />
      <SceneBackground
        accentColor="#00e5ff"
        variant="tech"
        showParticles
        showDataStream={false}
        showHUD
        showLightStreaks
      />

      {/* Abstract GPU visuals scattered – montage feel */}
      <AbstractGPUVisual frame={frame} color="#00e5ff" x={60} y={80} size={180} delay={0} />
      <AbstractGPUVisual frame={frame} color="#ea00d9" x={1650} y={120} size={160} delay={8} />
      <AbstractGPUVisual frame={frame} color="#69ff47" x={80} y={700} size={140} delay={4} />
      <AbstractGPUVisual frame={frame} color="#ff6d00" x={1680} y={680} size={150} delay={12} />

      {/* Large radial glow behind title */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, #00e5ff08 0%, transparent 70%)",
          opacity: interpolate(frame, [0, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      />

      {/* CENTER CONTENT */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
        }}
      >
        {/* Series label */}
        <div
          style={{
            opacity: interpolate(frame, [8, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            color: "#00e5ff99",
            fontSize: 13,
            fontFamily: "'Courier New', monospace",
            letterSpacing: 8,
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          NVIDIA RTX
        </div>

        {/* Main title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `scale(${titleScale})`,
            textAlign: "center",
            marginBottom: 8,
          }}
        >
          <NeonText
            color="#00e5ff"
            fontSize={96}
            fontWeight={900}
            letterSpacing={4}
            glowIntensity={1.5}
            fadeInStart={0}
            fadeInDuration={1}
          >
            6000 SERIES
          </NeonText>
        </div>

        {/* GPU model range */}
        <div
          style={{
            opacity: interpolate(frame, [25, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            display: "flex",
            gap: 24,
            marginBottom: 24,
          }}
        >
          {["6060", "6070", "6080", "6090"].map((model, i) => (
            <div
              key={model}
              style={{
                opacity: interpolate(
                  frame,
                  [25 + i * 5, 40 + i * 5],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                ),
                color: ["#00e5ff", "#69ff47", "#ff6d00", "#ea00d9"][i],
                fontSize: 22,
                fontWeight: 700,
                fontFamily: "'Arial', sans-serif",
                letterSpacing: 2,
                textShadow: `0 0 12px ${["#00e5ff", "#69ff47", "#ff6d00", "#ea00d9"][i]}`,
              }}
            >
              RTX {model}
            </div>
          ))}
        </div>

        {/* Divider line */}
        <div
          style={{
            width: `${lineExpand * 600}px`,
            height: 1,
            background: "linear-gradient(90deg, transparent, #00e5ff, transparent)",
            boxShadow: "0 0 10px #00e5ff60",
            marginBottom: 20,
            transition: "width 0.1s",
          }}
        />

        {/* Subtitle */}
        <div
          style={{
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleSlide}px)`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              color: "#b0bec5",
              fontSize: 32,
              fontWeight: 300,
              fontFamily: "'Arial', sans-serif",
              letterSpacing: 2,
            }}
          >
            The Next GPU Revolution?
          </div>
        </div>
      </div>

      {/* Flash frames for montage effect */}
      <FlashFrame frame={frame} at={3} />
      <FlashFrame frame={frame} at={7} />
      <FlashFrame frame={frame} at={11} />

      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center, transparent 40%, #000000cc 100%)",
          opacity: vignetteOpacity,
          pointerEvents: "none",
        }}
      />

      {/* Voiceover caption */}
      <VoiceoverCaption
        text='"By 2027, your current GPU might feel ancient." [VOICEOVER PLACEHOLDER]'
        showFrom={60}
        showUntil={420}
      />

      {/* Speculative disclaimer */}
      <div
        style={{
          position: "absolute",
          bottom: 90,
          left: "50%",
          transform: "translateX(-50%)",
          opacity: interpolate(frame, [100, 120], [0, 0.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          color: "#ea00d980",
          fontSize: 11,
          fontFamily: "'Courier New', monospace",
          letterSpacing: 2,
          textAlign: "center",
        }}
      >
        ALL RTX 6000 SERIES DETAILS ARE SPECULATIVE / PROJECTED / RUMORED
      </div>
    </div>
  );
};
