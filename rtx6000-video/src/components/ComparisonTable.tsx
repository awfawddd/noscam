import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { ComparisonRow } from "../data/gpuData";

interface ComparisonTableProps {
  rows: ComparisonRow[];
  fadeInStart?: number;
  accentColor?: string;
}

const HEADERS = ["Category", "RTX 3000", "RTX 4000", "RTX 5000", "RTX 6000 *"];
const COLORS = ["#4fc3f7", "#81c784", "#ffb74d", "#f06292", "#ea00d9"];

export const ComparisonTable: React.FC<ComparisonTableProps> = ({
  rows,
  fadeInStart = 0,
  accentColor = "#ea00d9",
}) => {
  const frame = useCurrentFrame();

  const tableOpacity = interpolate(frame, [fadeInStart, fadeInStart + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity: tableOpacity,
        border: "1px solid #ffffff12",
        borderRadius: 12,
        overflow: "hidden",
        background: "rgba(0,0,0,0.5)",
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Header row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1.2fr",
          background: "rgba(255,255,255,0.04)",
          borderBottom: "1px solid #ffffff18",
        }}
      >
        {HEADERS.map((h, i) => (
          <div
            key={h}
            style={{
              padding: "14px 16px",
              color: i === 0 ? "#78909c" : COLORS[i],
              fontSize: 12,
              fontWeight: 700,
              fontFamily: "'Courier New', monospace",
              letterSpacing: 1.5,
              textTransform: "uppercase",
              borderRight: i < HEADERS.length - 1 ? "1px solid #ffffff0a" : undefined,
              textShadow: i > 0 ? `0 0 8px ${COLORS[i]}80` : undefined,
            }}
          >
            {h}
          </div>
        ))}
      </div>

      {/* Data rows */}
      {rows.map((row, rowIdx) => {
        const rowDelay = fadeInStart + rowIdx * 8;
        const rowOpacity = interpolate(
          frame,
          [rowDelay + 15, rowDelay + 25],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        const slideX = interpolate(
          frame,
          [rowDelay + 15, rowDelay + 30],
          [-20, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        const cells = [
          row.category,
          row.rtx3000,
          row.rtx4000,
          row.rtx5000,
          row.rtx6000,
        ];

        return (
          <div
            key={row.category}
            style={{
              display: "grid",
              gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1.2fr",
              borderBottom:
                rowIdx < rows.length - 1 ? "1px solid #ffffff08" : undefined,
              opacity: rowOpacity,
              transform: `translateX(${slideX}px)`,
              background:
                rowIdx % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)",
            }}
          >
            {cells.map((cell, cellIdx) => (
              <div
                key={cellIdx}
                style={{
                  padding: "12px 16px",
                  color:
                    cellIdx === 0
                      ? "#90a4ae"
                      : cellIdx === 4
                      ? accentColor
                      : "#cfd8dc",
                  fontSize: cellIdx === 0 ? 12 : 13,
                  fontFamily:
                    cellIdx === 0 ? "'Courier New', monospace" : "'Arial', sans-serif",
                  fontWeight: cellIdx === 4 ? 700 : 400,
                  letterSpacing: cellIdx === 0 ? 1 : 0,
                  textTransform: cellIdx === 0 ? "uppercase" : undefined,
                  borderRight:
                    cellIdx < cells.length - 1
                      ? "1px solid #ffffff0a"
                      : undefined,
                  textShadow:
                    cellIdx === 4 ? `0 0 8px ${accentColor}60` : undefined,
                }}
              >
                {cell}
              </div>
            ))}
          </div>
        );
      })}

      {/* Speculative disclaimer */}
      <div
        style={{
          padding: "10px 16px",
          background: `${accentColor}08`,
          borderTop: `1px solid ${accentColor}20`,
          color: `${accentColor}80`,
          fontSize: 10,
          fontFamily: "'Courier New', monospace",
          letterSpacing: 1,
        }}
      >
        * RTX 6000 data is SPECULATIVE / PROJECTED — not based on confirmed benchmarks
      </div>
    </div>
  );
};
