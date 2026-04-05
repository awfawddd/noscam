/**
 * Scene 4 – What Could Change Technologically (1:20–2:00 | frames 2400–3600)
 * Futuristic AI architecture visualization with node networks
 */
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { SceneBackground } from "../components/ui/SceneBackground";
import { NeonText } from "../components/ui/NeonText";
import { NodeNetwork } from "../components/NodeNetwork";
import { VoiceoverCaption } from "../components/VoiceoverCaption";
import { GlowBorder } from "../components/ui/GlowBorder";
import { DataStream } from "../components/ui/DataStream";
import { ChipMacroBG, MatrixBG } from "../components/ui/ImageBackground";

interface TechPillProps {
  label: string;
  sublabel: string;
  color: string;
  fadeInStart: number;
  x: string;
  y: string;
}

const TechPill: React.FC<TechPillProps> = ({ label, sublabel, color, fadeInStart, x, y }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [fadeInStart, fadeInStart + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slide = interpolate(frame, [fadeInStart, fadeInStart + 20], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = Math.sin(frame * 0.06) * 0.2 + 0.8;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translateY(${slide}px)`,
        opacity,
      }}
    >
      <div
        style={{
          background: `${color}12`,
          border: `1px solid ${color}50`,
          borderRadius: 10,
          padding: "10px 18px",
          boxShadow: `0 0 ${16 * pulse}px ${color}30`,
        }}
      >
        <div
          style={{
            color,
            fontSize: 14,
            fontWeight: 700,
            fontFamily: "'Arial', sans-serif",
            letterSpacing: 0.5,
            marginBottom: 3,
            textShadow: `0 0 8px ${color}80`,
          }}
        >
          {label}
        </div>
        <div
          style={{
            color: `${color}80`,
            fontSize: 10,
            fontFamily: "'Courier New', monospace",
            letterSpacing: 1,
          }}
        >
          {sublabel}
        </div>
      </div>
    </div>
  );
};

export const Scene04Tech: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Section-within-scene scroll effect
  const phase1 = frame < 400; // AI rendering
  const phase2 = frame >= 400 && frame < 800; // Memory
  const phase3 = frame >= 800; // Efficiency

  const networkOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, background: "#020210", overflow: "hidden" }}>
      <ChipMacroBG opacity={0.20} />
      <MatrixBG opacity={0.12} />
      <SceneBackground
        accentColor="#69ff47"
        variant="tech"
        showParticles
        showDataStream
        showHUD
        showLightStreaks
      />

      {/* Data stream overlay */}
      <DataStream color="#69ff4720" density={8} style={{ opacity: 0.25 }} />

      {/* Section label */}
      <div
        style={{
          position: "absolute",
          top: 40,
          left: "50%",
          transform: "translateX(-50%)",
          opacity: interpolate(frame, [5, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          color: "#69ff4780",
          fontSize: 11,
          fontFamily: "'Courier New', monospace",
          letterSpacing: 6,
          textTransform: "uppercase",
        }}
      >
        Chapter 03 — Architecture
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "80px 100px 60px",
          gap: 24,
        }}
      >
        {/* Title */}
        <div
          style={{
            opacity: titleOpacity,
            textAlign: "center",
            flexShrink: 0,
          }}
        >
          <NeonText
            color="#69ff47"
            fontSize={46}
            fontWeight={800}
            letterSpacing={1}
            glowIntensity={1.1}
            fadeInStart={0}
            fadeInDuration={1}
          >
            What Could Change Inside
          </NeonText>
          <div
            style={{
              color: "#78909c",
              fontSize: 16,
              fontFamily: "'Arial', sans-serif",
              marginTop: 8,
              opacity: interpolate(frame, [12, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            Abstract AI architecture concept — speculative visualization
          </div>
        </div>

        {/* Main content: Node network + tech pills */}
        <div
          style={{
            display: "flex",
            gap: 40,
            width: "100%",
            flex: 1,
            alignItems: "center",
            minHeight: 0,
          }}
        >
          {/* Left: tech feature list */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              width: 300,
              flexShrink: 0,
            }}
          >
            {[
              {
                title: "AI-Driven Rendering",
                desc: "Neural pipelines replace traditional rasterization stages",
                tag: "AI PIPELINE",
                color: "#69ff47",
                delay: 20,
              },
              {
                title: "Predictive Frame Gen",
                desc: "AI predicts future frames before they're needed",
                tag: "FRAME PREDICTION",
                color: "#00e5ff",
                delay: 35,
              },
              {
                title: "Next-Gen Memory",
                desc: "Conceptual bandwidth & capacity improvements",
                tag: "MEMORY ARCH",
                color: "#ffb74d",
                delay: 50,
              },
              {
                title: "Efficiency Leap",
                desc: "More performance per watt via intelligent workload routing",
                tag: "POWER MGMT",
                color: "#f06292",
                delay: 65,
              },
            ].map((item) => {
              const op = interpolate(frame, [item.delay, item.delay + 20], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const sl = interpolate(frame, [item.delay, item.delay + 20], [20, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <GlowBorder
                  key={item.title}
                  color={item.color}
                  borderRadius={10}
                  padding="14px 18px"
                  glowSize={12}
                  fadeInStart={0}
                  fadeInDuration={1}
                  style={{
                    opacity: op,
                    transform: `translateX(${sl}px)`,
                  }}
                >
                  <div
                    style={{
                      color: item.color,
                      fontSize: 13,
                      fontWeight: 700,
                      fontFamily: "'Arial', sans-serif",
                      marginBottom: 4,
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      color: "#78909c",
                      fontSize: 11,
                      fontFamily: "'Arial', sans-serif",
                      lineHeight: 1.5,
                      marginBottom: 8,
                    }}
                  >
                    {item.desc}
                  </div>
                  <div
                    style={{
                      display: "inline-block",
                      background: `${item.color}18`,
                      border: `1px solid ${item.color}40`,
                      borderRadius: 4,
                      padding: "2px 8px",
                      color: `${item.color}aa`,
                      fontSize: 9,
                      fontFamily: "'Courier New', monospace",
                      letterSpacing: 1,
                    }}
                  >
                    {item.tag} — RUMORED
                  </div>
                </GlowBorder>
              );
            })}
          </div>

          {/* Right: Node network visualization */}
          <div
            style={{
              flex: 1,
              opacity: networkOpacity,
              position: "relative",
            }}
          >
            <NodeNetwork
              nodeCount={18}
              color="#69ff47"
              width={700}
              height={420}
              labels={[
                "Vertex AI",
                "Neural RT",
                "Frame Gen",
                "Shader AI",
                "Memory Ctrl",
                "AI Upscale",
              ]}
              style={{ margin: "0 auto" }}
            />

            {/* Center label overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  background: "#69ff4710",
                  border: "1px solid #69ff4730",
                  borderRadius: "50%",
                  width: 120,
                  height: 120,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: interpolate(frame, [40, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                }}
              >
                <div
                  style={{
                    color: "#69ff47",
                    fontSize: 11,
                    fontFamily: "'Courier New', monospace",
                    letterSpacing: 1,
                    textAlign: "center",
                    textShadow: "0 0 8px #69ff47",
                  }}
                >
                  AI
                  <br />
                  CORE
                  <br />
                  <span style={{ fontSize: 9, opacity: 0.6 }}>CONCEPTUAL</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Rumored banner */}
        <div
          style={{
            opacity: interpolate(frame, [70, 90], [0, 0.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            color: "#69ff4760",
            fontSize: 10,
            fontFamily: "'Courier New', monospace",
            letterSpacing: 2,
            textAlign: "center",
            flexShrink: 0,
          }}
        >
          ★ NEXT-GEN ARCHITECTURE IS RUMORED — ABSTRACT VISUALIZATION ONLY — NOT A REAL PRODUCT RENDER
        </div>
      </div>

      <VoiceoverCaption
        text="The architecture underneath could be unlike anything before — built intelligence-first. [VOICEOVER PLACEHOLDER]"
        showFrom={30}
        showUntil={1150}
      />
    </div>
  );
};
