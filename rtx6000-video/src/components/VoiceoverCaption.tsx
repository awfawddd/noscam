import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface VoiceoverCaptionProps {
  text: string;
  showFrom?: number;
  showUntil?: number;
  position?: "bottom" | "top";
}

export const VoiceoverCaption: React.FC<VoiceoverCaptionProps> = ({
  text,
  showFrom = 0,
  showUntil = 9999,
  position = "bottom",
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [showFrom, showFrom + 15, showUntil - 10, showUntil],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const slideY = interpolate(frame, [showFrom, showFrom + 15], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        [position]: 56,
        left: "50%",
        transform: `translateX(-50%) translateY(${slideY}px)`,
        opacity,
        zIndex: 100,
        maxWidth: 900,
        textAlign: "center",
        pointerEvents: "none",
      }}
    >
      {/* Caption bar */}
      <div
        style={{
          background: "rgba(0,0,0,0.75)",
          border: "1px solid #00e5ff30",
          borderRadius: 8,
          padding: "10px 24px",
          backdropFilter: "blur(12px)",
        }}
      >
        <p
          style={{
            color: "#e0f7fa",
            fontSize: 16,
            fontFamily: "'Arial', sans-serif",
            fontStyle: "italic",
            margin: 0,
            lineHeight: 1.5,
            letterSpacing: 0.3,
          }}
        >
          {text}
        </p>
      </div>
    </div>
  );
};
