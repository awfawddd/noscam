// ─────────────────────────────────────────────────────────────────────────────
// GPU Data Configuration
// All RTX 6000 series data is SPECULATIVE / PROJECTED / RUMORED
// RTX 2000–5000 data is representative for illustrative comparison only
// ─────────────────────────────────────────────────────────────────────────────

export type GPUTier = "entry" | "mid" | "high" | "flagship";

export interface GPUSpec {
  model: string;
  tier: GPUTier;
  tagline: string;
  resolution: string;
  aiCapability: string; // 1–10
  rayTracing: string;   // 1–10
  efficiency: string;   // 1–10
  performance: string;  // 1–10
  highlight: string;
  color: string;        // accent color for card
  isSpeculative: boolean;
}

export const RTX_6000_LINEUP: GPUSpec[] = [
  {
    model: "RTX 6060",
    tier: "entry",
    tagline: "Mainstream AI Gaming",
    resolution: "1080p – 1440p",
    aiCapability: "7/10",
    rayTracing: "6/10",
    efficiency: "9/10",
    performance: "6/10",
    highlight: "Entry-level AI upscaling, peak efficiency",
    color: "#00e5ff",
    isSpeculative: true,
  },
  {
    model: "RTX 6070",
    tier: "mid",
    tagline: "The Sweet Spot",
    resolution: "1440p – 4K",
    aiCapability: "8/10",
    rayTracing: "8/10",
    efficiency: "9/10",
    performance: "8/10",
    highlight: "Best price-to-performance, AI + RT balance",
    color: "#69ff47",
    isSpeculative: true,
  },
  {
    model: "RTX 6080",
    tier: "high",
    tagline: "High-End Neural Rendering",
    resolution: "4K High Refresh",
    aiCapability: "9/10",
    rayTracing: "9/10",
    efficiency: "8/10",
    performance: "9/10",
    highlight: "Advanced neural rendering, ultra-high refresh 4K",
    color: "#ff6d00",
    isSpeculative: true,
  },
  {
    model: "RTX 6090",
    tier: "flagship",
    tagline: "Ultimate Flagship",
    resolution: "8K / Extreme",
    aiCapability: "10/10",
    rayTracing: "10/10",
    efficiency: "8/10",
    performance: "10/10",
    highlight: "Maximum AI rendering, enthusiast & creator tier",
    color: "#ea00d9",
    isSpeculative: true,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Generational Timeline Data
// ─────────────────────────────────────────────────────────────────────────────

export interface GenerationData {
  name: string;
  year: string;
  label: string;
  description: string;
  color: string;
  isSpeculative: boolean;
}

export const GPU_GENERATIONS: GenerationData[] = [
  {
    name: "RTX 2000",
    year: "2018",
    label: "Ray Tracing Begins",
    description: "First consumer ray tracing. The hardware RT pipeline is born.",
    color: "#4fc3f7",
    isSpeculative: false,
  },
  {
    name: "RTX 3000",
    year: "2020",
    label: "Performance Leap",
    description: "Massive rasterization jump. DLSS 2.0 reshapes upscaling.",
    color: "#81c784",
    isSpeculative: false,
  },
  {
    name: "RTX 4000",
    year: "2022",
    label: "AI Frame Generation",
    description: "DLSS 3 introduces AI-generated frames. Efficiency architecture.",
    color: "#ffb74d",
    isSpeculative: false,
  },
  {
    name: "RTX 5000",
    year: "2025",
    label: "AI Refinement",
    description: "Multi-frame generation, neural shaders, transformer-based AI.",
    color: "#f06292",
    isSpeculative: false,
  },
  {
    name: "RTX 6000",
    year: "2027*",
    label: "AI-First Era",
    description: "Fully AI-driven rendering pipeline. Intelligence at every stage.",
    color: "#ea00d9",
    isSpeculative: true,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Comparison Table Data
// ─────────────────────────────────────────────────────────────────────────────

export interface ComparisonRow {
  category: string;
  rtx3000: string;
  rtx4000: string;
  rtx5000: string;
  rtx6000: string;
}

export const COMPARISON_TABLE: ComparisonRow[] = [
  {
    category: "Performance",
    rtx3000: "Baseline",
    rtx4000: "+65%",
    rtx5000: "+110%",
    rtx6000: "+200%*",
  },
  {
    category: "Efficiency",
    rtx3000: "Standard",
    rtx4000: "Improved",
    rtx5000: "High",
    rtx6000: "Extreme*",
  },
  {
    category: "AI Capability",
    rtx3000: "DLSS 2",
    rtx4000: "DLSS 3",
    rtx5000: "DLSS 4",
    rtx6000: "Neural AI*",
  },
  {
    category: "Ray Tracing",
    rtx3000: "Gen 1",
    rtx4000: "Gen 2",
    rtx5000: "Gen 3",
    rtx6000: "Gen 4*",
  },
  {
    category: "Frame Gen",
    rtx3000: "None",
    rtx4000: "1× AI",
    rtx5000: "Multi-frame",
    rtx6000: "Predictive*",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Voiceover / Caption Placeholders
// ─────────────────────────────────────────────────────────────────────────────

export const VOICEOVER_CAPTIONS: Record<string, string> = {
  scene1:
    "By 2027, your current GPU might feel ancient. [VOICEOVER PLACEHOLDER]",
  scene2:
    "From the first ray traced triangle to a fully AI-driven pipeline — this is the evolution. [VOICEOVER PLACEHOLDER]",
  scene3:
    "The RTX 6000 series is expected to span four tiers — each designed to dominate its segment. [VOICEOVER PLACEHOLDER]",
  scene4:
    "The architecture underneath could be unlike anything before — built intelligence-first. [VOICEOVER PLACEHOLDER]",
  scene5:
    "Looking back, every generation solved a different problem. The 6000 series may solve them all at once. [VOICEOVER PLACEHOLDER]",
  scene6:
    "But the road to 2027 is not without obstacles. [VOICEOVER PLACEHOLDER]",
  scene7:
    "So — do you upgrade now, or wait for the future? [VOICEOVER PLACEHOLDER]",
  scene8:
    "The future of gaming isn't just more pixels. It's intelligent worlds. [VOICEOVER PLACEHOLDER]",
  scene9:
    "RTX 6000 Series. 6060 to 6090. A new era of GPUs? [VOICEOVER PLACEHOLDER]",
};

// ─────────────────────────────────────────────────────────────────────────────
// Video Composition Constants
// ─────────────────────────────────────────────────────────────────────────────

export const VIDEO_CONFIG = {
  fps: 30,
  width: 1920,
  height: 1080,
  // Scene start frames (at 30fps)
  scenes: {
    s1Start: 0,      // 0:00
    s2Start: 450,    // 0:15
    s3Start: 1200,   // 0:40
    s4Start: 2400,   // 1:20
    s5Start: 3600,   // 2:00
    s6Start: 4800,   // 2:40
    s7Start: 5550,   // 3:05
    s8Start: 6450,   // 3:35
    s9Start: 7200,   // 4:00
    totalFrames: 7800, // 4:20
  },
};
