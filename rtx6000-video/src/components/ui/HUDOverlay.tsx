import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface HUDOverlayProps {
  color?: string;
  showCorners?: boolean;
  showGrid?: boolean;
  showScanline?: boolean;
  style?: React.CSSProperties;
}

export const HUDOverlay: React.FC<HUDOverlayProps> = ({
  color = "#00e5ff",
  showCorners = true,
  showGrid = true,
  showScanline = true,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const scanlineY = (frame * 2) % 110 - 10;

  const cornerSize = 28;
  const cornerThickness = 2;

  const cornerStyle = (pos: string): React.CSSProperties => {
    const base: React.CSSProperties = {
      position: "absolute",
      width: cornerSize,
      height: cornerSize,
    };
    const border = `${cornerThickness}px solid ${color}`;
    if (pos === "tl") return { ...base, top: 24, left: 24, borderTop: border, borderLeft: border };
    if (pos === "tr") return { ...base, top: 24, right: 24, borderTop: border, borderRight: border };
    if (pos === "bl") return { ...base, bottom: 24, left: 24, borderBottom: border, borderLeft: border };
    return { ...base, bottom: 24, right: 24, borderBottom: border, borderRight: border };
  };

  const gridOpacity = 0.04;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        ...style,
      }}
    >
      {/* Subtle grid */}
      {showGrid && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(${color}${Math.round(gridOpacity * 255).toString(16).padStart(2, "0")} 1px, transparent 1px),
              linear-gradient(90deg, ${color}${Math.round(gridOpacity * 255).toString(16).padStart(2, "0")} 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />
      )}

      {/* Scanline */}
      {showScanline && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: `${scanlineY}%`,
            height: 2,
            background: `linear-gradient(90deg, transparent, ${color}60, transparent)`,
            opacity: 0.6,
          }}
        />
      )}

      {/* Corner accents */}
      {showCorners && (
        <>
          <div style={cornerStyle("tl")} />
          <div style={cornerStyle("tr")} />
          <div style={cornerStyle("bl")} />
          <div style={cornerStyle("br")} />
        </>
      )}

      {/* Top-left status indicator */}
      <div
        style={{
          position: "absolute",
          top: 30,
          left: 70,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: color,
            opacity: Math.sin(frame * 0.15) * 0.5 + 0.5,
            boxShadow: `0 0 8px ${color}`,
          }}
        />
        <span
          style={{
            color: `${color}90`,
            fontSize: 11,
            fontFamily: "'Courier New', monospace",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          SPECULATIVE CONTENT
        </span>
      </div>

      {/* Bottom-right frame counter */}
      <div
        style={{
          position: "absolute",
          bottom: 30,
          right: 70,
          color: `${color}50`,
          fontSize: 10,
          fontFamily: "'Courier New', monospace",
          letterSpacing: 1,
        }}
      >
        {String(frame).padStart(6, "0")}
      </div>
    </div>
  );
};
