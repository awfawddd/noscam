/**
 * Scene 8 – The Future of Gaming (3:35–4:00 | frames 6450–7200)
 * Near-photoreal environments, AI textures, dynamic lighting, intelligent rendering
 */
import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { SceneBackground } from "../components/ui/SceneBackground";
import { NeonText } from "../components/ui/NeonText";
import { VoiceoverCaption } from "../components/VoiceoverCaption";
import { GlowBorder } from "../components/ui/GlowBorder";
import { NodeNetwork } from "../components/NodeNetwork";
import { GamingSetupBG, MatrixBG } from "../components/ui/ImageBackground";

interface FuturePanelProps {
  title: string;
  description: string;
  accent: string;
  label: string;
  delay: number;
  width?: number;
}

const FuturePanel: React.FC<FuturePanelProps> = ({ title, description, accent, label, delay, width = 240 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [delay, delay + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slideY = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 90 },
    from: 30,
    to: 0,
  });

  const glowPulse = Math.sin(frame * 0.06) * 0.3 + 0.7;

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${slideY}px)`,
        width,
        position: "relative",
      }}
    >
      {/* Top accent bar */}
      <div
        style={{
          height: 3,
          background: `linear-gradient(90deg, ${accent}, ${accent}00)`,
          boxShadow: `0 0 10px ${accent}`,
          marginBottom: 0,
          opacity: glowPulse,
        }}
      />
      <GlowBorder
        color={accent}
        borderRadius="0 0 12px 12px"
        padding="18px 20px"
        glowSize={14}
        fadeInStart={0}
        fadeInDuration={1}
      >
        <div
          style={{
            color: accent,
            fontSize: 15,
            fontWeight: 700,
            fontFamily: "'Arial', sans-serif",
            marginBottom: 8,
            textShadow: `0 0 8px ${accent}80`,
          }}
        >
          {title}
        </div>
        <div
          style={{
            color: "#78909c",
            fontSize: 11,
            fontFamily: "'Arial', sans-serif",
            lineHeight: 1.6,
            marginBottom: 10,
          }}
        >
          {description}
        </div>
        <div
          style={{
            display: "inline-block",
            background: `${accent}12`,
            border: `1px solid ${accent}30`,
            borderRadius: 4,
            padding: "2px 8px",
            color: `${accent}90`,
            fontSize: 9,
            fontFamily: "'Courier New', monospace",
            letterSpacing: 1,
          }}
        >
          {label}
        </div>
      </GlowBorder>
    </div>
  );
};

export const Scene08FutureGaming: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const networkOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Slow dramatic zoom on background
  const bgScale = interpolate(frame, [0, 750], [1, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, background: "#020210", overflow: "hidden" }}>
      {/* Real gaming/tech photo layers */}
      <GamingSetupBG opacity={0.30} />
      <MatrixBG opacity={0.12} />
      {/* Animated background layers */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${bgScale})`,
          background: `
            radial-gradient(ellipse at 20% 80%, #00e5ff15 0%, transparent 40%),
            radial-gradient(ellipse at 80% 20%, #ea00d915 0%, transparent 40%),
            radial-gradient(ellipse at 50% 50%, #69ff4708 0%, transparent 60%),
            linear-gradient(180deg, #020210 0%, #050520 100%)
          `,
        }}
      />

      <SceneBackground
        accentColor="#00e5ff"
        variant="tech"
        showParticles
        showDataStream={false}
        showHUD
        showLightStreaks
      />

      {/* Section label */}
      <div
        style={{
          position: "absolute",
          top: 40,
          left: "50%",
          transform: "translateX(-50%)",
          opacity: interpolate(frame, [5, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          color: "#00e5ff80",
          fontSize: 11,
          fontFamily: "'Courier New', monospace",
          letterSpacing: 6,
          textTransform: "uppercase",
        }}
      >
        Chapter 07 — The Future of Gaming
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "80px 80px 60px",
          gap: 28,
        }}
      >
        {/* Title */}
        <div style={{ opacity: titleOpacity, textAlign: "center", flexShrink: 0 }}>
          <NeonText
            color="#00e5ff"
            fontSize={46}
            fontWeight={800}
            letterSpacing={1}
            glowIntensity={1.2}
            fadeInStart={0}
            fadeInDuration={1}
          >
            Not More Power — More Intelligence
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
            The shift from raw performance to intelligent, adaptive rendering
          </div>
        </div>

        {/* Main content row */}
        <div
          style={{
            display: "flex",
            gap: 32,
            width: "100%",
            flex: 1,
            alignItems: "center",
            minHeight: 0,
          }}
        >
          {/* Left column: future panels */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14, width: 260, flexShrink: 0 }}>
            <FuturePanel
              title="Near-Photoreal Environments"
              description="AI-generated geometry and lighting that adapts dynamically to scene context."
              accent="#00e5ff"
              label="AI GEOMETRY"
              delay={20}
            />
            <FuturePanel
              title="AI-Generated Textures"
              description="Neural networks create infinite detail at any resolution without memory limits."
              accent="#69ff47"
              label="NEURAL TEXTURES"
              delay={36}
            />
          </div>

          {/* Center: Node network visualization */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              opacity: networkOpacity,
            }}
          >
            <NodeNetwork
              nodeCount={16}
              color="#ea00d9"
              width={480}
              height={300}
              labels={["Scene AI", "Light Gen", "Texture AI", "Physics AI", "Sound AI"]}
            />

            {/* Center caption */}
            <div
              style={{
                textAlign: "center",
                opacity: interpolate(frame, [50, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              }}
            >
              <div
                style={{
                  color: "#ea00d9aa",
                  fontSize: 11,
                  fontFamily: "'Courier New', monospace",
                  letterSpacing: 2,
                  marginBottom: 4,
                }}
              >
                CONCEPTUAL AI RENDER PIPELINE
              </div>
              <div
                style={{
                  color: "#37474f",
                  fontSize: 10,
                  fontFamily: "'Arial', sans-serif",
                }}
              >
                Abstract visualization — not a real GPU architecture diagram
              </div>
            </div>
          </div>

          {/* Right column: future panels */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14, width: 260, flexShrink: 0 }}>
            <FuturePanel
              title="Dynamic Adaptive Lighting"
              description="Real-time lighting that responds to AI predictions, not just physics simulations."
              accent="#ff6d00"
              label="NEURAL LIGHTING"
              delay={52}
            />
            <FuturePanel
              title="Intelligent World Generation"
              description="Procedural worlds assisted by AI — infinite detail without artist intervention."
              accent="#ea00d9"
              label="WORLD AI"
              delay={68}
            />
          </div>
        </div>

        {/* Bottom quote */}
        <div
          style={{
            opacity: interpolate(frame, [90, 110], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            textAlign: "center",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              color: "#b0bec580",
              fontSize: 15,
              fontFamily: "'Arial', sans-serif",
              fontStyle: "italic",
              letterSpacing: 0.5,
            }}
          >
            "The future of gaming isn't just more pixels. It's intelligent worlds."
          </div>
        </div>
      </div>

      <VoiceoverCaption
        text="The future of gaming isn't just more pixels. It's intelligent worlds. [VOICEOVER PLACEHOLDER]"
        showFrom={30}
        showUntil={720}
      />
    </div>
  );
};
