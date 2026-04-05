import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface LightStreakProps {
  color?: string;
  angle?: number;      // degrees
  width?: number;      // px
  duration?: number;   // frames for one pass
  delay?: number;
  top?: string | number;
  opacity?: number;
}

export const LightStreak: React.FC<LightStreakProps> = ({
  color = "#00e5ff",
  angle = 0,
  width = 200,
  duration = 60,
  delay = 0,
  top = "50%",
  opacity = 0.6,
}) => {
  const frame = useCurrentFrame();
  const adjusted = (frame - delay + duration * 2) % (duration * 2);

  const x = interpolate(adjusted, [0, duration], [-20, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const visible = adjusted < duration;

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: `${x}%`,
        width,
        height: 1,
        background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
        boxShadow: `0 0 8px ${color}, 0 0 20px ${color}60`,
        opacity: visible ? opacity : 0,
        transform: `rotate(${angle}deg)`,
        pointerEvents: "none",
      }}
    />
  );
};

// Multi-streak decorator for scenes
export const LightStreaks: React.FC<{ color?: string }> = ({ color = "#00e5ff" }) => (
  <>
    <LightStreak color={color} top="15%" duration={80} delay={0} opacity={0.4} width={300} />
    <LightStreak color={color} top="50%" duration={60} delay={20} opacity={0.6} width={200} />
    <LightStreak color={color} top="75%" duration={90} delay={40} opacity={0.3} width={400} />
    <LightStreak color={color} top="30%" duration={70} delay={55} opacity={0.5} width={150} angle={-1} />
  </>
);
