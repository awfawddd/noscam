/**
 * Root.tsx — Main Remotion composition
 * RTX 6000 Series Video | 16:9 | 30fps | ~4:20 duration
 *
 * Scene map (all frames at 30fps):
 *   Scene 1  – Hook             :  0    – 450   (0:00–0:15)
 *   Scene 2  – Timeline         :  450  – 1200  (0:15–0:40)
 *   Scene 3  – Lineup           :  1200 – 2400  (0:40–1:20)
 *   Scene 4  – Tech             :  2400 – 3600  (1:20–2:00)
 *   Scene 5  – Comparison       :  3600 – 4800  (2:00–2:40)
 *   Scene 6  – Challenges       :  4800 – 5550  (2:40–3:05)
 *   Scene 7  – Users            :  5550 – 6450  (3:05–3:35)
 *   Scene 8  – Future Gaming    :  6450 – 7200  (3:35–4:00)
 *   Scene 9  – Ending           :  7200 – 7800  (4:00–4:20)
 */

import React from "react";
import {
  Composition,
  AbsoluteFill,
  Sequence,
} from "remotion";
import { Narrator } from "./components/Narrator";

import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02Timeline } from "./scenes/Scene02Timeline";
import { Scene03Lineup } from "./scenes/Scene03Lineup";
import { Scene04Tech } from "./scenes/Scene04Tech";
import { Scene05Comparison } from "./scenes/Scene05Comparison";
import { Scene06Challenges } from "./scenes/Scene06Challenges";
import { Scene07Users } from "./scenes/Scene07Users";
import { Scene08FutureGaming } from "./scenes/Scene08FutureGaming";
import { Scene09Ending } from "./scenes/Scene09Ending";
import { VIDEO_CONFIG } from "./data/gpuData";

const { scenes } = VIDEO_CONFIG;

// Scene durations
const DURATIONS = {
  s1: scenes.s2Start - scenes.s1Start,   // 450
  s2: scenes.s3Start - scenes.s2Start,   // 750
  s3: scenes.s4Start - scenes.s3Start,   // 1200
  s4: scenes.s5Start - scenes.s4Start,   // 1200
  s5: scenes.s6Start - scenes.s5Start,   // 1200
  s6: scenes.s7Start - scenes.s6Start,   // 750
  s7: scenes.s8Start - scenes.s7Start,   // 900
  s8: scenes.s9Start - scenes.s8Start,   // 750
  s9: scenes.totalFrames - scenes.s9Start, // 600
};

// Scene transition overlay (flash between scenes)
const SceneTransition: React.FC<{ at: number }> = ({ at }) => (
  <Sequence from={at} durationInFrames={8}>
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #000008, #010118)",
        opacity: 1,
        zIndex: 200,
      }}
    />
  </Sequence>
);

// Main video composition
const RTX6000Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#000008", fontFamily: "'Arial', sans-serif" }}>
      {/* ── Scene 1: Hook ── */}
      <Sequence from={scenes.s1Start} durationInFrames={DURATIONS.s1 + 8}>
        <Scene01Hook />
      </Sequence>

      {/* ── Scene 2: Evolution Timeline ── */}
      <Sequence from={scenes.s2Start} durationInFrames={DURATIONS.s2 + 8}>
        <Scene02Timeline />
      </Sequence>

      {/* ── Scene 3: Lineup Breakdown ── */}
      <Sequence from={scenes.s3Start} durationInFrames={DURATIONS.s3 + 8}>
        <Scene03Lineup />
      </Sequence>

      {/* ── Scene 4: Technology ── */}
      <Sequence from={scenes.s4Start} durationInFrames={DURATIONS.s4 + 8}>
        <Scene04Tech />
      </Sequence>

      {/* ── Scene 5: Comparison ── */}
      <Sequence from={scenes.s5Start} durationInFrames={DURATIONS.s5 + 8}>
        <Scene05Comparison />
      </Sequence>

      {/* ── Scene 6: Challenges ── */}
      <Sequence from={scenes.s6Start} durationInFrames={DURATIONS.s6 + 8}>
        <Scene06Challenges />
      </Sequence>

      {/* ── Scene 7: Users ── */}
      <Sequence from={scenes.s7Start} durationInFrames={DURATIONS.s7 + 8}>
        <Scene07Users />
      </Sequence>

      {/* ── Scene 8: Future Gaming ── */}
      <Sequence from={scenes.s8Start} durationInFrames={DURATIONS.s8 + 8}>
        <Scene08FutureGaming />
      </Sequence>

      {/* ── Scene 9: Ending ── */}
      <Sequence from={scenes.s9Start} durationInFrames={DURATIONS.s9}>
        <Scene09Ending />
      </Sequence>

      {/* ── Narrator voiceover audio ── */}
      <Narrator />

      {/* ── Black flash transitions between scenes ── */}
      <SceneTransition at={scenes.s2Start - 4} />
      <SceneTransition at={scenes.s3Start - 4} />
      <SceneTransition at={scenes.s4Start - 4} />
      <SceneTransition at={scenes.s5Start - 4} />
      <SceneTransition at={scenes.s6Start - 4} />
      <SceneTransition at={scenes.s7Start - 4} />
      <SceneTransition at={scenes.s8Start - 4} />
      <SceneTransition at={scenes.s9Start - 4} />
    </AbsoluteFill>
  );
};

// Remotion registry
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RTX6000Video"
        component={RTX6000Video}
        durationInFrames={VIDEO_CONFIG.scenes.totalFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
        defaultProps={{}}
      />
    </>
  );
};
