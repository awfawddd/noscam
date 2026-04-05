import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface NeonTextProps {
  children: React.ReactNode;
  color?: string;
  fontSize?: number;
  fontWeight?: number | string;
  letterSpacing?: number;
  glowIntensity?: number;
  fadeInStart?: number;
  fadeInDuration?: number;
  style?: React.CSSProperties;
  tag?: "h1" | "h2" | "h3" | "p" | "span" | "div";
}

export const NeonText: React.FC<NeonTextProps> = ({
  children,
  color = "#00e5ff",
  fontSize = 48,
  fontWeight = 700,
  letterSpacing = 2,
  glowIntensity = 1,
  fadeInStart = 0,
  fadeInDuration = 20,
  style = {},
  tag: Tag = "div",
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [fadeInStart, fadeInStart + fadeInDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = Math.sin(frame * 0.05) * 0.15 + 0.85;

  const glow = `
    0 0 ${6 * glowIntensity * pulse}px ${color},
    0 0 ${14 * glowIntensity * pulse}px ${color},
    0 0 ${28 * glowIntensity * pulse}px ${color}60,
    0 0 ${50 * glowIntensity * pulse}px ${color}30
  `;

  return (
    <Tag
      style={{
        color,
        fontSize,
        fontWeight,
        letterSpacing,
        textShadow: glow,
        opacity,
        fontFamily: "'Arial', 'Helvetica Neue', sans-serif",
        lineHeight: 1.2,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
};
