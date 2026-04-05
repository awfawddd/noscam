/**
 * Scene 7 – What It Means for Users (3:05–3:35 | frames 5550–6450)
 * UI-style decision tree: upgrade now vs. wait for RTX 6000
 */
import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { SceneBackground } from "../components/ui/SceneBackground";
import { NeonText } from "../components/ui/NeonText";
import { VoiceoverCaption } from "../components/VoiceoverCaption";
import { GlowBorder } from "../components/ui/GlowBorder";
import { PersonTechBG, GamingSetupBG } from "../components/ui/ImageBackground";

interface DecisionNodeProps {
  label: string;
  sublabel: string;
  items: string[];
  color: string;
  fadeInStart: number;
  recommended?: boolean;
}

const DecisionNode: React.FC<DecisionNodeProps> = ({
  label, sublabel, items, color, fadeInStart, recommended = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [fadeInStart, fadeInStart + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = spring({
    frame: frame - fadeInStart,
    fps,
    config: { damping: 14, stiffness: 90 },
    from: 0.9,
    to: 1,
  });

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale})`,
        position: "relative",
      }}
    >
      {recommended && (
        <div
          style={{
            position: "absolute",
            top: -14,
            right: 16,
            background: color,
            color: "#000",
            fontSize: 9,
            fontWeight: 800,
            padding: "3px 12px",
            borderRadius: "0 0 8px 8px",
            letterSpacing: 1.5,
            zIndex: 1,
          }}
        >
          POPULAR CHOICE
        </div>
      )}
      <GlowBorder
        color={color}
        borderRadius={16}
        padding="24px"
        glowSize={recommended ? 20 : 12}
        fadeInStart={0}
        fadeInDuration={1}
        style={{ height: "100%" }}
      >
        {/* Header */}
        <div
          style={{
            color,
            fontSize: 20,
            fontWeight: 800,
            fontFamily: "'Arial', sans-serif",
            marginBottom: 6,
            textShadow: `0 0 10px ${color}80`,
            letterSpacing: 0.5,
          }}
        >
          {label}
        </div>
        <div
          style={{
            color: "#78909c",
            fontSize: 13,
            fontFamily: "'Arial', sans-serif",
            marginBottom: 16,
            lineHeight: 1.4,
          }}
        >
          {sublabel}
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background: `linear-gradient(90deg, ${color}40, transparent)`,
            marginBottom: 16,
          }}
        />

        {/* Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {items.map((item, i) => {
            const itemOpacity = interpolate(
              frame,
              [fadeInStart + 15 + i * 6, fadeInStart + 30 + i * 6],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  opacity: itemOpacity,
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    backgroundColor: color,
                    marginTop: 5,
                    flexShrink: 0,
                    boxShadow: `0 0 6px ${color}`,
                  }}
                />
                <div
                  style={{
                    color: "#b0bec5",
                    fontSize: 12,
                    fontFamily: "'Arial', sans-serif",
                    lineHeight: 1.5,
                  }}
                >
                  {item}
                </div>
              </div>
            );
          })}
        </div>
      </GlowBorder>
    </div>
  );
};

export const Scene07Users: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Decision tree arrow
  const arrowOpacity = interpolate(frame, [55, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const questionOpacity = interpolate(frame, [20, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, background: "#030312", overflow: "hidden" }}>
      <PersonTechBG opacity={0.45} />
      <GamingSetupBG opacity={0.20} />
      <SceneBackground
        accentColor="#00e5ff"
        variant="default"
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
        Chapter 06 — Your Decision
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "80px 80px 60px",
          gap: 20,
        }}
      >
        {/* Title */}
        <div style={{ opacity: titleOpacity, textAlign: "center", flexShrink: 0 }}>
          <NeonText
            color="#00e5ff"
            fontSize={44}
            fontWeight={800}
            letterSpacing={1}
            glowIntensity={1.1}
            fadeInStart={0}
            fadeInDuration={1}
          >
            Upgrade Now or Wait?
          </NeonText>
        </div>

        {/* Central question */}
        <div
          style={{
            opacity: questionOpacity,
            background: "#00e5ff08",
            border: "1px solid #00e5ff20",
            borderRadius: 12,
            padding: "14px 32px",
            textAlign: "center",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              color: "#b0bec5",
              fontSize: 18,
              fontFamily: "'Arial', sans-serif",
              fontWeight: 300,
              letterSpacing: 1,
            }}
          >
            You're on an older GPU. RTX 6000 is 12–18 months away. What do you do?
          </div>
        </div>

        {/* Three-column decision tree */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr auto 1fr",
            gap: 0,
            width: "100%",
            flex: 1,
            alignItems: "center",
            minHeight: 0,
          }}
        >
          {/* Option 1: Upgrade now */}
          <DecisionNode
            label="Upgrade Now"
            sublabel="Buy RTX 4000 / 5000 today"
            items={[
              "Immediate, massive performance gain",
              "No more waiting — enjoy better gaming now",
              "RTX 5000 DLSS 4 + Frame Gen is already impressive",
              "May miss out if RTX 6060/6070 launches strong",
            ]}
            color="#ffb74d"
            fadeInStart={40}
          />

          {/* Arrow right */}
          <div style={{ opacity: arrowOpacity, padding: "0 10px", textAlign: "center" }}>
            <div style={{ color: "#546e7a", fontSize: 20 }}>⟷</div>
          </div>

          {/* Option 2: Wait for RTX 6060/6070 */}
          <DecisionNode
            label="Wait for 6060/6070"
            sublabel="Hold out for entry/mid-range RTX 6000"
            items={[
              "RTX 6060 could be the best sub-$400 GPU ever",
              "RTX 6070 likely the new sweet spot for most gamers",
              "AI-first architecture from the ground up",
              "Risk: delays, pricing issues, or supply shortages",
            ]}
            color="#69ff47"
            fadeInStart={55}
            recommended
          />

          {/* Arrow right */}
          <div style={{ opacity: arrowOpacity, padding: "0 10px", textAlign: "center" }}>
            <div style={{ color: "#546e7a", fontSize: 20 }}>⟷</div>
          </div>

          {/* Option 3: Wait for flagship */}
          <DecisionNode
            label="Wait for 6080/6090"
            sublabel="Hold for the absolute best"
            items={[
              "RTX 6090 could be a generational leap",
              "Neural rendering, 8K, extreme AI workloads",
              "Enthusiast / creator / prosumer territory",
              "Risk: premium pricing, long wait, market uncertainty",
            ]}
            color="#ea00d9"
            fadeInStart={70}
          />
        </div>

        {/* Bottom guidance */}
        <div
          style={{
            opacity: interpolate(frame, [110, 130], [0, 0.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            color: "#546e7a",
            fontSize: 12,
            fontFamily: "'Arial', sans-serif",
            textAlign: "center",
            flexShrink: 0,
            lineHeight: 1.5,
            maxWidth: 700,
          }}
        >
          The right answer depends on your current hardware and budget. Neither choice is wrong.
        </div>
      </div>

      <VoiceoverCaption
        text="So — do you upgrade now, or wait for the future? [VOICEOVER PLACEHOLDER]"
        showFrom={30}
        showUntil={860}
      />
    </div>
  );
};
