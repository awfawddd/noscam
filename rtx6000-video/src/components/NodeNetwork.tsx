import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";

interface Node {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  label?: string;
}

interface Edge {
  from: number;
  to: number;
}

interface NodeNetworkProps {
  nodeCount?: number;
  color?: string;
  width?: number;
  height?: number;
  labels?: string[];
  style?: React.CSSProperties;
}

export const NodeNetwork: React.FC<NodeNetworkProps> = ({
  nodeCount = 12,
  color = "#00e5ff",
  width = 800,
  height = 400,
  labels = [],
  style = {},
}) => {
  const frame = useCurrentFrame();

  const nodes: Node[] = useMemo(() => {
    return Array.from({ length: nodeCount }, (_, i) => ({
      id: i,
      x: 10 + Math.random() * 80,
      y: 10 + Math.random() * 80,
      size: Math.random() * 8 + 4,
      color: i < labels.length ? color : `${color}80`,
      label: labels[i],
    }));
  }, [nodeCount, color, labels.length]);

  const edges: Edge[] = useMemo(() => {
    const result: Edge[] = [];
    for (let i = 0; i < nodes.length; i++) {
      const connections = Math.floor(Math.random() * 2) + 1;
      for (let c = 0; c < connections; c++) {
        const target = Math.floor(Math.random() * nodes.length);
        if (target !== i) result.push({ from: i, to: target });
      }
    }
    return result;
  }, [nodes]);

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        ...style,
      }}
    >
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {/* Edges */}
        {edges.map((edge, i) => {
          const from = nodes[edge.from];
          const to = nodes[edge.to];
          const pulse = Math.sin(frame * 0.06 + i * 0.8) * 0.5 + 0.5;
          return (
            <line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={color}
              strokeWidth="0.3"
              strokeOpacity={0.15 + pulse * 0.15}
            />
          );
        })}

        {/* Animated data packets along edges */}
        {edges.slice(0, 6).map((edge, i) => {
          const from = nodes[edge.from];
          const to = nodes[edge.to];
          const t = ((frame * 1.5 + i * 30) % 90) / 90;
          const px = from.x + (to.x - from.x) * t;
          const py = from.y + (to.y - from.y) * t;
          return (
            <circle
              key={`p-${i}`}
              cx={px}
              cy={py}
              r="0.8"
              fill={color}
              opacity={0.9}
            />
          );
        })}
      </svg>

      {/* Node circles with labels */}
      {nodes.map((node) => {
        const pulse = Math.sin(frame * 0.08 + node.id) * 0.3 + 0.7;
        return (
          <div
            key={node.id}
            style={{
              position: "absolute",
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: "translate(-50%, -50%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
            }}
          >
            <div
              style={{
                width: node.size,
                height: node.size,
                borderRadius: "50%",
                backgroundColor: node.color,
                boxShadow: `0 0 ${node.size * 2 * pulse}px ${node.color}`,
                border: `1px solid ${node.color}`,
              }}
            />
            {node.label && (
              <div
                style={{
                  color: `${color}cc`,
                  fontSize: 9,
                  fontFamily: "'Courier New', monospace",
                  letterSpacing: 0.5,
                  whiteSpace: "nowrap",
                  textShadow: `0 0 6px ${color}`,
                  background: "rgba(0,0,0,0.6)",
                  padding: "2px 6px",
                  borderRadius: 4,
                }}
              >
                {node.label}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
