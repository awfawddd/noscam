import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  color: string;
  angle: number;
  drift: number;
}

interface ParticleFieldProps {
  count?: number;
  colors?: string[];
  maxSize?: number;
  speed?: number;
  style?: React.CSSProperties;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  count = 60,
  colors = ["#00e5ff", "#ea00d9", "#69ff47", "#ffffff"],
  maxSize = 3,
  speed = 0.3,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const particles: Particle[] = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * maxSize + 0.5,
      speed: Math.random() * speed + 0.1,
      opacity: Math.random() * 0.6 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
      angle: Math.random() * Math.PI * 2,
      drift: Math.random() * 0.5 - 0.25,
    }));
  }, [count, maxSize, speed]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        ...style,
      }}
    >
      {particles.map((p) => {
        const yOffset = (frame * p.speed) % 100;
        const xDrift = Math.sin(frame * 0.02 + p.angle) * p.drift * 5;
        const currentY = (p.y - yOffset + 100) % 100;
        const twinkle = Math.sin(frame * 0.1 + p.id) * 0.3 + 0.7;

        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: `${p.x + xDrift}%`,
              top: `${currentY}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: p.color,
              opacity: p.opacity * twinkle,
              boxShadow: `0 0 ${p.size * 3}px ${p.color}80`,
              transform: "translate(-50%, -50%)",
            }}
          />
        );
      })}
    </div>
  );
};
