import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { NeonText } from "./ui/NeonText";

interface TitleCardProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  accentColor?: string;
  fadeInStart?: number;
  style?: React.CSSProperties;
  titleSize?: number;
  subtitleSize?: number;
  align?: "center" | "left" | "right";
}

export const TitleCard: React.FC<TitleCardProps> = ({
  title,
  subtitle,
  eyebrow,
  accentColor = "#00e5ff",
  fadeInStart = 0,
  style = {},
  titleSize = 80,
  subtitleSize = 28,
  align = "center",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [fadeInStart, fadeInStart + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [fadeInStart + 15, fadeInStart + 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleScale = spring({
    frame: frame - fadeInStart,
    fps,
    config: { damping: 14, stiffness: 100, mass: 0.8 },
    from: 0.85,
    to: 1,
  });

  const lineWidth = interpolate(frame, [fadeInStart + 10, fadeInStart + 40], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const alignStyle: React.CSSProperties = {
    textAlign: align,
    alignItems: align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start",
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        ...alignStyle,
        ...style,
      }}
    >
      {eyebrow && (
        <div
          style={{
            opacity: subtitleOpacity,
            color: `${accentColor}cc`,
            fontSize: 13,
            fontFamily: "'Courier New', monospace",
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          {eyebrow}
        </div>
      )}

      <div style={{ opacity: titleOpacity, transform: `scale(${titleScale})` }}>
        <NeonText
          color={accentColor}
          fontSize={titleSize}
          fontWeight={900}
          letterSpacing={-1}
          glowIntensity={1.2}
          fadeInStart={0}
          fadeInDuration={1}
        >
          {title}
        </NeonText>
      </div>

      {/* Accent line */}
      <div
        style={{
          height: 2,
          width: `${lineWidth}%`,
          background: `linear-gradient(90deg, ${accentColor}, ${accentColor}00)`,
          boxShadow: `0 0 10px ${accentColor}80`,
        }}
      />

      {subtitle && (
        <div
          style={{
            opacity: subtitleOpacity,
            color: "#b0bec5",
            fontSize: subtitleSize,
            fontFamily: "'Arial', sans-serif",
            fontWeight: 300,
            letterSpacing: 1,
            maxWidth: 800,
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};
