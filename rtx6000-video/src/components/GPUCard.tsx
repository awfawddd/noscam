import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { GPUSpec } from "../data/gpuData";
import { GlowBorder } from "./ui/GlowBorder";
import { NeonText } from "./ui/NeonText";

interface StatBarProps {
  label: string;
  value: string;
  color: string;
  frame: number;
  delay: number;
}

const StatBar: React.FC<StatBarProps> = ({ label, value, color, frame, delay }) => {
  const numericValue = parseInt(value.split("/")[0], 10);
  const total = parseInt(value.split("/")[1], 10) || 10;
  const pct = numericValue / total;

  const barWidth = interpolate(frame, [delay, delay + 25], [0, pct * 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ marginBottom: 10 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 4,
          color: "#90a4ae",
          fontSize: 11,
          fontFamily: "'Courier New', monospace",
          letterSpacing: 1,
          textTransform: "uppercase",
        }}
      >
        <span>{label}</span>
        <span style={{ color }}>{value}</span>
      </div>
      <div
        style={{
          height: 3,
          background: "rgba(255,255,255,0.08)",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${barWidth}%`,
            background: `linear-gradient(90deg, ${color}80, ${color})`,
            boxShadow: `0 0 8px ${color}80`,
            borderRadius: 2,
          }}
        />
      </div>
    </div>
  );
};

interface GPUCardProps {
  gpu: GPUSpec;
  fadeInStart?: number;
  index?: number;
  compact?: boolean;
}

export const GPUCard: React.FC<GPUCardProps> = ({
  gpu,
  fadeInStart = 0,
  index = 0,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stagger = index * 12;
  const start = fadeInStart + stagger;

  const opacity = interpolate(frame, [start, start + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slideY = spring({
    frame: frame - start,
    fps,
    config: { damping: 14, stiffness: 80 },
    from: 40,
    to: 0,
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${slideY}px)`,
        position: "relative",
      }}
    >
      <GlowBorder
        color={gpu.color}
        borderRadius={16}
        padding={compact ? 20 : 28}
        glowSize={20}
        fadeInStart={0}
        fadeInDuration={1}
      >
        {/* Tier badge */}
        <div
          style={{
            position: "absolute",
            top: -1,
            right: 20,
            background: gpu.color,
            color: "#000",
            fontSize: 9,
            fontWeight: 800,
            letterSpacing: 2,
            padding: "3px 10px",
            borderRadius: "0 0 6px 6px",
            textTransform: "uppercase",
          }}
        >
          {gpu.tier}
        </div>

        {/* Model name */}
        <div style={{ marginBottom: 8 }}>
          <NeonText
            color={gpu.color}
            fontSize={compact ? 28 : 36}
            fontWeight={900}
            letterSpacing={2}
            glowIntensity={1}
            fadeInStart={0}
            fadeInDuration={1}
          >
            {gpu.model}
          </NeonText>
        </div>

        {/* Tagline */}
        <div
          style={{
            color: "#b0bec5",
            fontSize: 13,
            fontFamily: "'Arial', sans-serif",
            marginBottom: compact ? 12 : 16,
            letterSpacing: 0.5,
          }}
        >
          {gpu.tagline}
        </div>

        {/* Resolution target */}
        <div
          style={{
            display: "inline-block",
            background: `${gpu.color}18`,
            border: `1px solid ${gpu.color}40`,
            borderRadius: 6,
            padding: "4px 12px",
            color: gpu.color,
            fontSize: 12,
            fontFamily: "'Courier New', monospace",
            letterSpacing: 1,
            marginBottom: compact ? 12 : 18,
          }}
        >
          {gpu.resolution}
        </div>

        {!compact && (
          <>
            {/* Stats */}
            <div style={{ marginBottom: 16 }}>
              <StatBar label="Performance" value={gpu.performance} color={gpu.color} frame={frame} delay={start + 10} />
              <StatBar label="AI Capability" value={gpu.aiCapability} color={gpu.color} frame={frame} delay={start + 15} />
              <StatBar label="Ray Tracing" value={gpu.rayTracing} color={gpu.color} frame={frame} delay={start + 20} />
              <StatBar label="Efficiency" value={gpu.efficiency} color={gpu.color} frame={frame} delay={start + 25} />
            </div>

            {/* Highlight */}
            <div
              style={{
                color: "#78909c",
                fontSize: 11,
                fontFamily: "'Arial', sans-serif",
                lineHeight: 1.5,
                borderTop: `1px solid ${gpu.color}20`,
                paddingTop: 12,
              }}
            >
              {gpu.highlight}
            </div>
          </>
        )}

        {/* Speculative label */}
        {gpu.isSpeculative && (
          <div
            style={{
              position: "absolute",
              bottom: 8,
              right: 12,
              color: `${gpu.color}60`,
              fontSize: 9,
              fontFamily: "'Courier New', monospace",
              letterSpacing: 1,
            }}
          >
            ★ SPECULATIVE
          </div>
        )}
      </GlowBorder>
    </div>
  );
};
