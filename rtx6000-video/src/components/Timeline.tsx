import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { GenerationData } from "../data/gpuData";
import { NeonText } from "./ui/NeonText";

interface TimelineProps {
  generations: GenerationData[];
  fadeInStart?: number;
}

export const Timeline: React.FC<TimelineProps> = ({ generations, fadeInStart = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineProgress = interpolate(
    frame,
    [fadeInStart, fadeInStart + 60],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div style={{ position: "relative", padding: "0 60px" }}>
      {/* Horizontal line */}
      <div
        style={{
          position: "absolute",
          top: 32,
          left: 60,
          height: 2,
          width: `${lineProgress}%`,
          background: "linear-gradient(90deg, #4fc3f7, #81c784, #ffb74d, #f06292, #ea00d9)",
          boxShadow: "0 0 12px rgba(100,200,255,0.5)",
          transition: "width 0.1s",
          maxWidth: "calc(100% - 120px)",
        }}
      />

      {/* Nodes */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          position: "relative",
        }}
      >
        {generations.map((gen, idx) => {
          const nodeDelay = fadeInStart + idx * 15;
          const nodeProgress = (lineProgress / 100) * generations.length;
          const isVisible = idx <= nodeProgress;

          const dotOpacity = interpolate(
            frame,
            [nodeDelay, nodeDelay + 10],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          const textDelay = nodeDelay + 8;
          const textOpacity = interpolate(
            frame,
            [textDelay, textDelay + 15],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          const cardSlide = spring({
            frame: frame - textDelay,
            fps,
            config: { damping: 15, stiffness: 80 },
            from: 20,
            to: 0,
          });

          const pulse = Math.sin(frame * 0.08 + idx) * 0.3 + 0.7;

          return (
            <div
              key={gen.name}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                flex: 1,
                opacity: isVisible ? 1 : 0.15,
                transition: "opacity 0.3s",
              }}
            >
              {/* Node dot */}
              <div
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  backgroundColor: gen.color,
                  boxShadow: `0 0 ${12 * pulse}px ${gen.color}, 0 0 ${24 * pulse}px ${gen.color}60`,
                  opacity: dotOpacity,
                  border: `2px solid ${gen.color}`,
                  zIndex: 1,
                  position: "relative",
                  marginBottom: 20,
                }}
              />

              {/* Info card */}
              <div
                style={{
                  opacity: textOpacity,
                  transform: `translateY(${cardSlide}px)`,
                  textAlign: "center",
                  maxWidth: 160,
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    color: `${gen.color}aa`,
                    fontFamily: "'Courier New', monospace",
                    letterSpacing: 2,
                    marginBottom: 4,
                  }}
                >
                  {gen.year}
                </div>
                <div
                  style={{
                    color: gen.color,
                    fontSize: 18,
                    fontWeight: 700,
                    fontFamily: "'Arial', sans-serif",
                    marginBottom: 6,
                    textShadow: `0 0 10px ${gen.color}80`,
                  }}
                >
                  {gen.name}
                </div>
                <div
                  style={{
                    color: "#90a4ae",
                    fontSize: 12,
                    fontWeight: 600,
                    fontFamily: "'Arial', sans-serif",
                    marginBottom: 6,
                    textTransform: "uppercase",
                    letterSpacing: 1,
                  }}
                >
                  {gen.label}
                </div>
                <div
                  style={{
                    color: "#607d8b",
                    fontSize: 11,
                    fontFamily: "'Arial', sans-serif",
                    lineHeight: 1.5,
                  }}
                >
                  {gen.description}
                </div>
                {gen.isSpeculative && (
                  <div
                    style={{
                      marginTop: 8,
                      fontSize: 9,
                      color: `${gen.color}80`,
                      fontFamily: "'Courier New', monospace",
                      letterSpacing: 1,
                    }}
                  >
                    ★ SPECULATIVE
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
