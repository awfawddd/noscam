/**
 * Narrator — plays TTS voiceover audio per scene.
 * Audio files live in public/audio/s1.mp3 … s9.mp3
 * Generated with Google TTS (English, natural voice).
 */
import React from "react";
import { Audio, staticFile, Sequence } from "remotion";
import { VIDEO_CONFIG } from "../data/gpuData";

const { scenes } = VIDEO_CONFIG;

interface NarratorTrackProps {
  from: number;
  file: string;
  volume?: number;
}

const NarratorTrack: React.FC<NarratorTrackProps> = ({ from, file, volume = 1 }) => (
  <Sequence from={from}>
    <Audio src={staticFile(file)} volume={volume} />
  </Sequence>
);

export const Narrator: React.FC = () => (
  <>
    <NarratorTrack from={scenes.s1Start + 10} file="audio/s1.mp3" />
    <NarratorTrack from={scenes.s2Start + 15} file="audio/s2.mp3" />
    <NarratorTrack from={scenes.s3Start + 15} file="audio/s3.mp3" />
    <NarratorTrack from={scenes.s4Start + 15} file="audio/s4.mp3" />
    <NarratorTrack from={scenes.s5Start + 15} file="audio/s5.mp3" />
    <NarratorTrack from={scenes.s6Start + 15} file="audio/s6.mp3" />
    <NarratorTrack from={scenes.s7Start + 15} file="audio/s7.mp3" />
    <NarratorTrack from={scenes.s8Start + 15} file="audio/s8.mp3" />
    <NarratorTrack from={scenes.s9Start + 10} file="audio/s9.mp3" />
  </>
);
