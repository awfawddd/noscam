/**
 * Scene 6 – The Hidden Challenges (2:40–3:05 | frames 4800–5550)
 * Darker tone: supply constraints, AI competition, pricing risks
 */
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { SceneBackground } from "../components/ui/SceneBackground";
import { NeonText } from "../components/ui/NeonText";
import { VoiceoverCaption } from "../components/VoiceoverCaption";
import { GlowBorder } from "../components/ui/GlowBorder";
import { DataCenterBG, WaferBG } from "../components/ui/ImageBackground";

interface ChallengeCardProps {
  icon: string;
  title: string;
  desc: string;
  color: string;
  delay: number;
}

const ChallengeCard: React.FC<ChallengeCardProps> = ({ icon, title, desc, color, delay }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slide = interpolate(frame, [delay, delay + 25], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ opacity, transform: `translateY(${slide}px)` }}>
      <GlowBorder
        color={color}
        borderRadius={12}
        padding="20px 24px"
        glowSize={12}
        fadeInStart={0}
        fadeInDuration={1}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
          {/* Icon block */}
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 10,
              background: `${color}18`,
              border: `1px solid ${color}40`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              flexShrink: 0,
            }}
          >
            {icon}
          </div>
          {/* Text */}
          <div>
            <div
              style={{
                color,
                fontSize: 16,
                fontWeight: 700,
                fontFamily: "'Arial', sans-serif",
                marginBottom: 6,
                textShadow: `0 0 8px ${color}60`,
              }}
            >
              {title}
            </div>
            <div
              style={{
                color: "#78909c",
                fontSize: 12,
                fontFamily: "'Arial', sans-serif",
                lineHeight: 1.6,
              }}
            >
              {desc}
            </div>
          </div>
        </div>
      </GlowBorder>
    </div>
  );
};

export const Scene06Challenges: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Darker, more dramatic radial
  const dramaticGlow = interpolate(frame, [0, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const challenges = [
    {
      icon: "⚡",
      title: "Supply Constraints",
      desc: "TSMC and Samsung fab capacity remains heavily contested. Advanced nodes for next-gen GPUs could face production bottlenecks through 2026–2027.",
      color: "#ff5252",
      delay: 20,
    },
    {
      icon: "🤖",
      title: "AI Industry Demand",
      desc: "Data centers and AI training are consuming massive GPU allocations. Consumer gaming GPUs compete directly for the same silicon capacity.",
      color: "#ff6d00",
      delay: 38,
    },
    {
      icon: "💰",
      title: "Pricing Pressures",
      desc: "If AI demand stays high, gaming GPU prices could remain elevated well into 2027. The RTX 6090 may carry a premium far beyond current flagships.",
      color: "#ffb74d",
      delay: 56,
    },
    {
      icon: "📅",
      title: "Potential Timeline Delays",
      desc: "Architectural complexity and market dynamics could push the RTX 6000 launch later than anticipated. Consumer launches often lag enterprise GPU releases.",
      color: "#78909c",
      delay: 74,
    },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, background: "#010108", overflow: "hidden" }}>
      {/* Real factory/datacenter photo layers */}
      <DataCenterBG opacity={0.22} />
      <WaferBG opacity={0.15} />
      {/* Darker background for this scene */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 50% 100%, #ff525215 0%, transparent 50%),
                        linear-gradient(180deg, #010108 0%, #050010 100%)`,
          opacity: dramaticGlow,
        }}
      />

      <SceneBackground
        accentColor="#ff5252"
        variant="dark"
        showParticles={false}
        showDataStream={false}
        showHUD
        showLightStreaks={false}
      />

      {/* Subtle particle field — dimmer */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 50% 50%, #ff525208 0%, transparent 60%)`,
        }}
      />

      {/* Section label */}
      <div
        style={{
          position: "absolute",
          top: 40,
          left: "50%",
          transform: "translateX(-50%)",
          opacity: interpolate(frame, [5, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          color: "#ff525280",
          fontSize: 11,
          fontFamily: "'Courier New', monospace",
          letterSpacing: 6,
          textTransform: "uppercase",
        }}
      >
        Chapter 05 — Hidden Challenges
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "80px 120px 60px",
          gap: 24,
        }}
      >
        {/* Title */}
        <div style={{ opacity: titleOpacity, textAlign: "center", flexShrink: 0 }}>
          <NeonText
            color="#ff5252"
            fontSize={46}
            fontWeight={800}
            letterSpacing={1}
            glowIntensity={1.1}
            fadeInStart={0}
            fadeInDuration={1}
          >
            The Road to 2027 Has Obstacles
          </NeonText>
          <div
            style={{
              color: "#546e7a",
              fontSize: 16,
              fontFamily: "'Arial', sans-serif",
              marginTop: 8,
              opacity: interpolate(frame, [12, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            What could slow or reshape the RTX 6000 series launch
          </div>
        </div>

        {/* Challenge cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            width: "100%",
            flex: 1,
            minHeight: 0,
          }}
        >
          {challenges.map((c) => (
            <ChallengeCard key={c.title} {...c} />
          ))}
        </div>

        {/* Bottom caveat */}
        <div
          style={{
            opacity: interpolate(frame, [100, 120], [0, 0.7], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            color: "#37474f",
            fontSize: 11,
            fontFamily: "'Courier New', monospace",
            letterSpacing: 1,
            textAlign: "center",
            flexShrink: 0,
          }}
        >
          These are industry-observed trends and general market analysis — not product confirmations
        </div>
      </div>

      <VoiceoverCaption
        text="But the road to 2027 is not without obstacles. [VOICEOVER PLACEHOLDER]"
        showFrom={30}
        showUntil={700}
      />
    </div>
  );
};
