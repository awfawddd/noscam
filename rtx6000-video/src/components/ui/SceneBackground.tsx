import React from "react";
import { useCurrentFrame } from "remotion";
import { ParticleField } from "./ParticleField";
import { DataStream } from "./DataStream";
import { HUDOverlay } from "./HUDOverlay";
import { LightStreaks } from "./LightStreak";

interface SceneBackgroundProps {
  accentColor?: string;
  variant?: "default" | "dark" | "tech" | "minimal";
  showParticles?: boolean;
  showDataStream?: boolean;
  showHUD?: boolean;
  showLightStreaks?: boolean;
}

export const SceneBackground: React.FC<SceneBackgroundProps> = ({
  accentColor = "#00e5ff",
  variant = "default",
  showParticles = true,
  showDataStream = false,
  showHUD = true,
  showLightStreaks = true,
}) => {
  const frame = useCurrentFrame();

  const gradients: Record<string, string> = {
    default: `radial-gradient(ellipse at 20% 50%, ${accentColor}12 0%, transparent 50%),
              radial-gradient(ellipse at 80% 50%, #ea00d912 0%, transparent 50%),
              linear-gradient(180deg, #050510 0%, #070720 50%, #050510 100%)`,
    dark: `radial-gradient(ellipse at 50% 50%, #0a0a1a 0%, #020208 100%)`,
    tech: `radial-gradient(ellipse at 30% 30%, ${accentColor}15 0%, transparent 40%),
           radial-gradient(ellipse at 70% 70%, #ea00d915 0%, transparent 40%),
           linear-gradient(135deg, #030312 0%, #080820 100%)`,
    minimal: `linear-gradient(180deg, #030308 0%, #060615 100%)`,
  };

  return (
    <div style={{ position: "absolute", inset: 0, background: gradients[variant] }}>
      {showDataStream && (
        <DataStream color={accentColor} density={15} style={{ opacity: 0.4 }} />
      )}
      {showParticles && (
        <ParticleField
          count={40}
          colors={[accentColor, "#ea00d9", "#ffffff"]}
          maxSize={2}
          speed={0.2}
        />
      )}
      {showLightStreaks && <LightStreaks color={accentColor} />}
      {showHUD && <HUDOverlay color={accentColor} />}
    </div>
  );
};
