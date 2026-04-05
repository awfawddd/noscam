# RTX 6000 Series — Cinematic Remotion Video

A high-end, cinematic tech documentary built with [Remotion](https://remotion.dev), covering the speculative NVIDIA RTX 6000 series GPU lineup.

> **Disclaimer:** All RTX 6000 series details (specs, performance, release timeline) are **speculative, projected, or rumored**. This video is editorial/educational content and is not affiliated with or endorsed by NVIDIA.

---

## Structure

```
rtx6000-video/
├── src/
│   ├── index.ts                    # Remotion entry point
│   ├── Root.tsx                    # Main composition + scene sequencer
│   ├── data/
│   │   └── gpuData.ts              # All editable GPU specs, captions, config
│   ├── components/
│   │   ├── ui/
│   │   │   ├── NeonText.tsx        # Glowing animated text
│   │   │   ├── GlowBorder.tsx      # Animated neon border containers
│   │   │   ├── ParticleField.tsx   # Floating particle background
│   │   │   ├── HUDOverlay.tsx      # Scanline + corner + grid overlay
│   │   │   ├── DataStream.tsx      # Matrix-style data rain
│   │   │   ├── LightStreak.tsx     # Horizontal light sweep effects
│   │   │   └── SceneBackground.tsx # Composited scene background system
│   │   ├── Timeline.tsx            # Generational GPU timeline
│   │   ├── GPUCard.tsx             # Individual GPU card with stat bars
│   │   ├── ComparisonTable.tsx     # Multi-generation data table
│   │   ├── TitleCard.tsx           # Animated title + subtitle blocks
│   │   ├── VoiceoverCaption.tsx    # Caption/subtitle bar
│   │   └── NodeNetwork.tsx         # AI node network visualization
│   └── scenes/
│       ├── Scene01Hook.tsx         # 0:00–0:15  Hook montage
│       ├── Scene02Timeline.tsx     # 0:15–0:40  Evolution timeline
│       ├── Scene03Lineup.tsx       # 0:40–1:20  RTX 6060–6090 lineup
│       ├── Scene04Tech.tsx         # 1:20–2:00  Architecture concepts
│       ├── Scene05Comparison.tsx   # 2:00–2:40  Gen comparisons + table
│       ├── Scene06Challenges.tsx   # 2:40–3:05  Supply/pricing challenges
│       ├── Scene07Users.tsx        # 3:05–3:35  Upgrade decision tree
│       ├── Scene08FutureGaming.tsx # 3:35–4:00  Future of gaming
│       └── Scene09Ending.tsx       # 4:00–4:20  Cinematic outro
├── package.json
├── remotion.config.ts
└── tsconfig.json
```

---

## Video Specs

| Property | Value |
|----------|-------|
| Resolution | 1920 × 1080 (16:9) |
| Frame Rate | 30 fps |
| Duration | ~4:20 (7800 frames) |
| Format | H.264 MP4 |
| Style | Dark UI, neon accents, cinematic |

---

## Scene Breakdown

| Scene | Time | Frames | Description |
|-------|------|--------|-------------|
| 1 | 0:00–0:15 | 0–450 | Hook — abstract GPU montage, title reveal |
| 2 | 0:15–0:40 | 450–1200 | Evolution timeline RTX 2000→6000 |
| 3 | 0:40–1:20 | 1200–2400 | 4-tier lineup: 6060, 6070, 6080, 6090 |
| 4 | 1:20–2:00 | 2400–3600 | Future architecture concepts (abstract) |
| 5 | 2:00–2:40 | 3600–4800 | Gen-by-gen comparisons + data table |
| 6 | 2:40–3:05 | 4800–5550 | Supply chain, AI demand, challenges |
| 7 | 3:05–3:35 | 5550–6450 | User decision tree: upgrade vs wait |
| 8 | 3:35–4:00 | 6450–7200 | Future of gaming: intelligent worlds |
| 9 | 4:00–4:20 | 7200–7800 | Cinematic ending + RTX 6090 silhouette |

---

## Getting Started

```bash
cd rtx6000-video
npm install
npm start          # Opens Remotion Studio (browser preview)
npm run render     # Renders to out/rtx6000-video.mp4
npm run still      # Renders a single preview frame
```

---

## Customization

### Edit GPU Specs
All GPU data lives in `src/data/gpuData.ts`:
- `RTX_6000_LINEUP` — 4 GPU cards with colors, stats, labels
- `GPU_GENERATIONS` — Timeline entries (RTX 2000–6000)
- `COMPARISON_TABLE` — Multi-gen data table rows
- `VOICEOVER_CAPTIONS` — Replace with real voiceover text or TTS output
- `VIDEO_CONFIG` — Scene start frames, fps, resolution

### Add Real Voiceover
Replace the `[VOICEOVER PLACEHOLDER]` strings in `VOICEOVER_CAPTIONS` with your real script lines. You can also swap `VoiceoverCaption` components for actual audio-synced subtitle timing.

### Change Accent Colors
Each scene has its own `accentColor` prop on `SceneBackground`. Adjust to match your branding.

### Adjust Scene Timing
Edit `VIDEO_CONFIG.scenes` in `gpuData.ts` to shift scene boundaries. Scene durations in `Root.tsx` are computed automatically.

---

## Design System

- **Background**: `#020210` base, scene-specific radial gradients
- **Primary accent**: `#00e5ff` (cyan)
- **Secondary accent**: `#ea00d9` (magenta)
- **RTX 6060**: `#00e5ff`
- **RTX 6070**: `#69ff47`
- **RTX 6080**: `#ff6d00`
- **RTX 6090**: `#ea00d9`
- **Typography**: Arial / Helvetica Neue (system), Courier New for HUD/code labels
- **Motion**: Remotion `spring()` for physics-based reveals, `interpolate()` for linear animations

---

## License

Original code and design — MIT. GPU names and trademarks belong to their respective owners. All RTX 6000 specifications are fictional/speculative.
