import React from "react";
import { Img, useCurrentFrame, interpolate } from "remotion";

interface ImageBackgroundProps {
  src: string;
  opacity?: number;
  blendMode?: React.CSSProperties["mixBlendMode"];
  parallaxStrength?: number; // px of vertical parallax
  colorOverlay?: string;
  colorOverlayOpacity?: number;
  scale?: number;
  style?: React.CSSProperties;
}

/**
 * Cinematic image background with parallax + color grading overlay.
 * Images from Unsplash (free license – no attribution required).
 */
export const ImageBackground: React.FC<ImageBackgroundProps> = ({
  src,
  opacity = 0.18,
  blendMode = "screen",
  parallaxStrength = 30,
  colorOverlay = "#000020",
  colorOverlayOpacity = 0.55,
  scale = 1.08,
  style = {},
}) => {
  const frame = useCurrentFrame();

  const parallaxY = interpolate(frame, [0, 300], [0, parallaxStrength], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
      {/* The photo */}
      <Img
        src={src}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          transform: `scale(${scale}) translateY(${parallaxY}px)`,
          opacity,
          mixBlendMode: blendMode,
          filter: "saturate(1.4) contrast(1.1)",
        }}
      />
      {/* Dark color grade overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: colorOverlay,
          opacity: colorOverlayOpacity,
        }}
      />
    </div>
  );
};

// ─── Pre-configured variants ───────────────────────────────────────────────

/** Circuit board macro – cyan tint */
export const CircuitBoardBG: React.FC<{ opacity?: number }> = ({ opacity = 0.22 }) => (
  <ImageBackground
    src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80&auto=format&fit=crop"
    opacity={opacity}
    blendMode="screen"
    colorOverlay="#000818"
    colorOverlayOpacity={0.6}
    parallaxStrength={20}
  />
);

/** GPU / graphics card closeup – magenta tint */
export const GPUCloseupBG: React.FC<{ opacity?: number }> = ({ opacity = 0.2 }) => (
  <ImageBackground
    src="https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=1920&q=80&auto=format&fit=crop"
    opacity={opacity}
    blendMode="screen"
    colorOverlay="#0a000a"
    colorOverlayOpacity={0.65}
    parallaxStrength={25}
  />
);

/** Server / data center – orange tint */
export const DataCenterBG: React.FC<{ opacity?: number }> = ({ opacity = 0.2 }) => (
  <ImageBackground
    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80&auto=format&fit=crop"
    opacity={opacity}
    blendMode="screen"
    colorOverlay="#080400"
    colorOverlayOpacity={0.65}
    parallaxStrength={15}
  />
);

/** Neon gaming setup – cyan/purple tint */
export const GamingSetupBG: React.FC<{ opacity?: number }> = ({ opacity = 0.25 }) => (
  <ImageBackground
    src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920&q=80&auto=format&fit=crop"
    opacity={opacity}
    blendMode="screen"
    colorOverlay="#000510"
    colorOverlayOpacity={0.55}
    parallaxStrength={30}
  />
);

/** Chip / processor macro – green tint */
export const ChipMacroBG: React.FC<{ opacity?: number }> = ({ opacity = 0.18 }) => (
  <ImageBackground
    src="https://images.unsplash.com/photo-1555617981-dac3772ef4b7?w=1920&q=80&auto=format&fit=crop"
    opacity={opacity}
    blendMode="screen"
    colorOverlay="#000800"
    colorOverlayOpacity={0.6}
    parallaxStrength={20}
  />
);

/** Futuristic code / matrix – dark green tint */
export const MatrixBG: React.FC<{ opacity?: number }> = ({ opacity = 0.15 }) => (
  <ImageBackground
    src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&q=80&auto=format&fit=crop"
    opacity={opacity}
    blendMode="screen"
    colorOverlay="#000208"
    colorOverlayOpacity={0.7}
    parallaxStrength={10}
  />
);

/** Wafer / silicon fab – blue tint */
export const WaferBG: React.FC<{ opacity?: number }> = ({ opacity = 0.2 }) => (
  <ImageBackground
    src="https://images.unsplash.com/photo-1562408590-e32931084e23?w=1920&q=80&auto=format&fit=crop"
    opacity={opacity}
    blendMode="screen"
    colorOverlay="#00010a"
    colorOverlayOpacity={0.65}
    parallaxStrength={15}
  />
);
