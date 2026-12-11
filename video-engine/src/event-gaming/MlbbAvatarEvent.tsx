import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import '@fontsource/dm-sans/700.css';
import {
  GamerStickmanOverlay,
  type StickmanMoodCue,
} from '../components/GamerStickman';
import timingsData from './mlbb-avatar-farm-pals.timings.json';

interface WordTiming {
  word: string;
  start: number;
  end: number;
}

interface SubtitleChunk {
  words: WordTiming[];
  start: number;
  end: number;
}

export const EPISODE_FPS = 30;
export const EPISODE_DURATION_SEC = 60.6;
export const EPISODE_DURATION_FRAMES = Math.round(EPISODE_DURATION_SEC * EPISODE_FPS);

function buildChunks(words: WordTiming[], maxWords = 4): SubtitleChunk[] {
  const chunks: SubtitleChunk[] = [];
  let buf: WordTiming[] = [];

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const prev = buf[buf.length - 1];
    const gap = prev ? w.start - prev.end : 0;

    if (buf.length > 0 && (buf.length >= maxWords || gap > 0.32)) {
      chunks.push({
        words: buf,
        start: buf[0].start,
        end: buf[buf.length - 1].end,
      });
      buf = [];
    }
    buf.push(w);
  }
  if (buf.length > 0) {
    chunks.push({
      words: buf,
      start: buf[0].start,
      end: buf[buf.length - 1].end,
    });
  }
  return chunks;
}

const ALL_WORDS: WordTiming[] = timingsData.words;
const SUBTITLE_CHUNKS = buildChunks(ALL_WORDS, 4);

const BOCIL_MOOD_TIMELINE: StickmanMoodCue[] = [
  { fromSec: 0, mood: 'salt' },
  { fromSec: 5.58, mood: 'hype' },
  { fromSec: 8.8, mood: 'point' },
  { fromSec: 12.5, mood: 'talk' },
  { fromSec: 19.7, mood: 'point' },
  { fromSec: 25.25, mood: 'hype' },
  { fromSec: 29.3, mood: 'talk' },
  { fromSec: 34.9, mood: 'hype' },
  { fromSec: 39.35, mood: 'point' },
  { fromSec: 47.7, mood: 'talk' },
  { fromSec: 51.4, mood: 'point' },
  { fromSec: 57.45, mood: 'hype' },
  { fromSec: 60.05, mood: 'idle' },
];

export const MlbbAvatarEvent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const [fontHandle] = useState(() => delayRender('Load DM Sans 700'));
  useEffect(() => {
    document.fonts.ready.then(() => continueRender(fontHandle));
  }, [fontHandle]);

  // Subtle organic camera motion (keeps UI 100% readable)
  let videoScale = 1.0;
  if (sec < 5.58) {
    // Gentle push-in during Hook
    videoScale = interpolate(sec, [0, 5.58], [1.0, 1.04], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (sec < 8.63) {
    // Punchline cut to Farm Pals kebun with quick punch-in settle
    videoScale = interpolate(sec, [5.58, 5.95, 8.63], [1.05, 1.015, 1.0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (sec >= 51.25) {
    // Gentle zoom on Quest screen & final Aang CTA
    videoScale = interpolate(sec, [51.25, 60.6], [1.0, 1.05], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  const activeChunk = SUBTITLE_CHUNKS.find(
    (ch) => sec >= ch.start - 0.05 && sec <= ch.end + 0.16,
  );

  const chunkLocalFrame = activeChunk
    ? Math.max(0, Math.round((sec - activeChunk.start) * fps))
    : 0;

  const chunkPop = spring({
    fps,
    frame: chunkLocalFrame,
    config: { damping: 18, stiffness: 260, mass: 0.55 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#090B14',
        fontFamily: '"DM Sans", system-ui, sans-serif',
        color: '#FFFFFF',
        overflow: 'hidden',
      }}
    >
      {/* 1. Ambient Blurred Live Gameplay Backdrop */}
      <AbsoluteFill>
        <OffthreadVideo
          src={staticFile('event-gaming/mlbb-avatar-farm-pals/bg-blurred-v2.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      {/* Natural Dark Vignette */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(6,8,16,0.72) 0%, rgba(6,8,16,0.28) 28%, rgba(6,8,16,0.22) 55%, rgba(6,8,16,0.82) 100%)',
        }}
      />

      {/* 2. Bocil Mabar Animated Character (lip-sync + timed mood cues) */}
      <GamerStickmanOverlay
        variant="bocil"
        position="top-center"
        words={ALL_WORDS}
        moodTimeline={BOCIL_MOOD_TIMELINE}
      />

      {/* 3. Full-Bleed Crisp Gameplay (1080x492, zero borders/headers/cards) */}
      <div
        style={{
          position: 'absolute',
          top: 600,
          left: 0,
          width: 1080,
          height: 492,
          overflow: 'hidden',
          boxShadow: '0 36px 100px rgba(0, 0, 0, 0.65)',
          backgroundColor: '#000',
        }}
      >
        <OffthreadVideo
          src={staticFile('event-gaming/mlbb-avatar-farm-pals/gameplay-v2.mp4')}
          volume={0.16}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${videoScale})`,
            transformOrigin: 'center center',
          }}
        />
      </div>

      {/* 3. Raw Bold Karaoke Subtitles (Zero Box, CapCut-style stroke) */}
      <div
        style={{
          position: 'absolute',
          top: 1188,
          left: 66,
          right: 66,
          minHeight: 200,
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
        }}
      >
        {activeChunk ? (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              columnGap: 22,
              rowGap: 12,
              textAlign: 'center',
              transform: `scale(${interpolate(chunkPop, [0, 1], [0.94, 1])})`,
              opacity: interpolate(chunkPop, [0, 1], [0.4, 1]),
            }}
          >
            {activeChunk.words.map((w, idx) => {
              const isSpoken = sec >= w.start - 0.03 && sec <= w.end + 0.08;
              return (
                <span
                  key={`${w.start}-${idx}`}
                  style={{
                    fontSize: 68,
                    fontWeight: 700,
                    lineHeight: 1.18,
                    color: isSpoken ? '#FBBF24' : '#FFFFFF',
                    transform: isSpoken ? 'scale(1.08)' : 'scale(1)',
                    display: 'inline-block',
                    WebkitTextStroke: '4.5px rgba(0, 0, 0, 0.92)',
                    paintOrder: 'stroke fill',
                    textShadow: '0 8px 28px rgba(0, 0, 0, 0.95)',
                  }}
                >
                  {w.word}
                </span>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* 4. ElevenLabs Voiceover Track */}
      <Audio src={staticFile('event-gaming/mlbb-avatar-farm-pals/vo-v2.mp3')} volume={1.0} />
    </AbsoluteFill>
  );
};
