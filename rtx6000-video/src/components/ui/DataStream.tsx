import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";

interface StreamColumn {
  x: number;
  speed: number;
  chars: string[];
  opacity: number;
}

interface DataStreamProps {
  color?: string;
  density?: number;
  style?: React.CSSProperties;
}

const CHARS = "01アイウエオカキ▲◆■░▒▓∞≡≈∑∏∂√∫Ω".split("");

export const DataStream: React.FC<DataStreamProps> = ({
  color = "#00e5ff",
  density = 20,
  style = {},
}) => {
  const frame = useCurrentFrame();

  const columns: StreamColumn[] = useMemo(() => {
    return Array.from({ length: density }, (_, i) => ({
      x: (i / density) * 100,
      speed: Math.random() * 1.5 + 0.5,
      chars: Array.from({ length: 20 }, () => CHARS[Math.floor(Math.random() * CHARS.length)]),
      opacity: Math.random() * 0.3 + 0.05,
    }));
  }, [density]);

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
      {columns.map((col, idx) => {
        const offset = (frame * col.speed * 2) % (col.chars.length * 22);
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: `${col.x}%`,
              top: 0,
              display: "flex",
              flexDirection: "column",
              gap: 2,
              transform: `translateY(${-col.chars.length * 22 + offset}px)`,
              opacity: col.opacity,
            }}
          >
            {[...col.chars, ...col.chars].map((char, ci) => (
              <span
                key={ci}
                style={{
                  color,
                  fontSize: 12,
                  fontFamily: "'Courier New', monospace",
                  lineHeight: "20px",
                  display: "block",
                  textShadow: `0 0 8px ${color}`,
                  opacity: ci < 3 ? 1 : 1 - ci / (col.chars.length * 2),
                }}
              >
                {char}
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );
};
