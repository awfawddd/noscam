import React from "react";
import { Img, useCurrentFrame, interpolate } from "remotion";

interface ImageBackgroundProps {
  src: string;
  opacity?: number;
  blendMode?: React.CSSProperties["mixBlendMode"];
  parallaxStrength?: number;
  colorOverlay?: string;
  colorOverlayOpacity?: number;
  scale?: number;
  style?: React.CSSProperties;
  objectPosition?: string;
}

export const ImageBackground: React.FC<ImageBackgroundProps> = ({
  src,
  opacity = 0.45,
  blendMode = "normal",
  parallaxStrength = 30,
  colorOverlay = "#000020",
  colorOverlayOpacity = 0.45,
  scale = 1.08,
  style = {},
  objectPosition = "center",
}) => {
  const frame = useCurrentFrame();

  const parallaxY = interpolate(frame, [0, 300], [0, parallaxStrength], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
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
        opacity: fadeIn,
        ...style,
      }}
    >
      <Img
        src={src}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          transform: `scale(${scale}) translateY(${parallaxY}px)`,
          opacity,
          mixBlendMode: blendMode,
          filter: "saturate(1.2) contrast(1.05) brightness(0.85)",
        }}
      />
      {/* Dark gradient overlay — keeps text readable */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `${colorOverlay}`,
          opacity: colorOverlayOpacity,
        }}
      />
      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.75) 100%)",
        }}
      />
    </div>
  );
};

// ─── Unsplash free-license photo variants ─────────────────────────────────

export const CircuitBoardBG: React.FC<{ opacity?: number }> = ({ opacity = 0.50 }) => (
  <ImageBackground
    src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80&auto=format&fit=crop"
    opacity={opacity}
    blendMode="normal"
    colorOverlay="rgba(0,4,20,1)"
    colorOverlayOpacity={0.50}
  />
);

export const GPUCloseupBG: React.FC<{ opacity?: number }> = ({ opacity = 0.50 }) => (
  <ImageBackground
    src="https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=1920&q=80&auto=format&fit=crop"
    opacity={opacity}
    blendMode="normal"
    colorOverlay="rgba(5,0,12,1)"
    colorOverlayOpacity={0.50}
  />
);

export const DataCenterBG: React.FC<{ opacity?: number }> = ({ opacity = 0.50 }) => (
  <ImageBackground
    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80&auto=format&fit=crop"
    opacity={opacity}
    blendMode="normal"
    colorOverlay="rgba(8,2,0,1)"
    colorOverlayOpacity={0.50}
  />
);

export const GamingSetupBG: React.FC<{ opacity?: number }> = ({ opacity = 0.55 }) => (
  <ImageBackground
    src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920&q=80&auto=format&fit=crop"
    opacity={opacity}
    blendMode="normal"
    colorOverlay="rgba(0,2,12,1)"
    colorOverlayOpacity={0.45}
  />
);

export const ChipMacroBG: React.FC<{ opacity?: number }> = ({ opacity = 0.48 }) => (
  <ImageBackground
    src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1920&q=80&auto=format&fit=crop"
    opacity={opacity}
    blendMode="normal"
    colorOverlay="rgba(0,6,0,1)"
    colorOverlayOpacity={0.50}
  />
);

export const MatrixBG: React.FC<{ opacity?: number }> = ({ opacity = 0.35 }) => (
  <ImageBackground
    src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&q=80&auto=format&fit=crop"
    opacity={opacity}
    blendMode="screen"
    colorOverlay="rgba(0,1,6,1)"
    colorOverlayOpacity={0.65}
  />
);

export const WaferBG: React.FC<{ opacity?: number }> = ({ opacity = 0.48 }) => (
  <ImageBackground
    src="https://images.unsplash.com/photo-1562408590-e32931084e23?w=1920&q=80&auto=format&fit=crop"
    opacity={opacity}
    blendMode="normal"
    colorOverlay="rgba(0,1,10,1)"
    colorOverlayOpacity={0.50}
  />
);

// New: comparison / performance benchmark feel
export const TechAbstractBG: React.FC<{ opacity?: number }> = ({ opacity = 0.45 }) => (
  <ImageBackground
    src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1920&q=80&auto=format&fit=crop"
    opacity={opacity}
    blendMode="normal"
    colorOverlay="rgba(4,0,8,1)"
    colorOverlayOpacity={0.52}
  />
);

// New: people / user / decision making
export const PersonTechBG: React.FC<{ opacity?: number }> = ({ opacity = 0.40 }) => (
  <ImageBackground
    src="https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=1920&q=80&auto=format&fit=crop"
    opacity={opacity}
    blendMode="normal"
    colorOverlay="rgba(0,2,12,1)"
    colorOverlayOpacity={0.55}
  />
);
