import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface GlowBorderProps {
  children: React.ReactNode;
  color?: string;
  borderWidth?: number;
  borderRadius?: number;
  padding?: number | string;
  glowSize?: number;
  animated?: boolean;
  style?: React.CSSProperties;
  fadeInStart?: number;
  fadeInDuration?: number;
}

export const GlowBorder: React.FC<GlowBorderProps> = ({
  children,
  color = "#00e5ff",
  borderWidth = 1,
  borderRadius = 12,
  padding = 24,
  glowSize = 16,
  animated = true,
  style = {},
  fadeInStart = 0,
  fadeInDuration = 20,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [fadeInStart, fadeInStart + fadeInDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = animated ? Math.sin(frame * 0.04) * 0.3 + 0.7 : 1;

  const boxShadow = `
    0 0 ${glowSize * pulse}px ${color}80,
    0 0 ${glowSize * 2 * pulse}px ${color}40,
    inset 0 0 ${glowSize * 0.5}px ${color}20
  `;

  return (
    <div
      style={{
        border: `${borderWidth}px solid ${color}`,
        borderRadius,
        padding,
        boxShadow,
        opacity,
        background: `linear-gradient(135deg, ${color}08 0%, transparent 60%, ${color}05 100%)`,
        backdropFilter: "blur(8px)",
        ...style,
      }}
    >
      {children}
    </div>
  );
};
