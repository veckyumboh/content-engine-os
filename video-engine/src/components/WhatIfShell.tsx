import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/fraunces/500.css';
import '@fontsource/fraunces/600.css';
import '@fontsource/fraunces/700.css';
import '@fontsource/fraunces/500-italic.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';

export interface WordTiming {
  word: string;
  start: number;
  end: number;
}

const BASE_CSS = `
* { box-sizing: border-box; margin: 0; padding: 0; }
`;

interface SubtitleChunk {
  words: WordTiming[];
  start: number;
  end: number;
}

function buildChunks(words: WordTiming[], maxWords = 5): SubtitleChunk[] {
  const chunks: SubtitleChunk[] = [];
  let buf: WordTiming[] = [];

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const prev = buf[buf.length - 1];
    const gap = prev ? w.start - prev.end : 0;

    if (buf.length > 0 && (buf.length >= maxWords || gap > 0.48)) {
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

interface WhatIfShellProps {
  handle?: string;
  accentColor: string;
  words: WordTiming[];
  children: React.ReactNode;
}

export const WhatIfShell: React.FC<WhatIfShellProps> = ({
  handle = '@whatif.media21',
  accentColor,
  words,
  children,
}) => {
  const [fontHandle] = useState(() => delayRender('Load Google Fonts'));
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        await document.fonts.ready;
      } finally {
        if (active) continueRender(fontHandle);
      }
    };
    const timer = setTimeout(() => {
      if (active) continueRender(fontHandle);
    }, 3500);
    load();
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [fontHandle]);

  const chunks = React.useMemo(() => buildChunks(words, 5), [words]);
  const activeChunk = chunks.find((c) => t >= c.start - 0.08 && t <= c.end + 0.32);

  // Subtle slow breathing radial light on matte off-black canvas
  const glowY = 40 + Math.sin(frame / 45) * 3;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% ${glowY}%, #1c1d22 0%, #0d0e11 68%)`,
        color: '#f7f7f4',
        fontFamily: "'DM Sans', sans-serif",
        overflow: 'hidden',
      }}
    >
      <style>{BASE_CSS}</style>

      {/* Subtle analog film grain overlay */}
      <AbsoluteFill
        style={{
          opacity: 0.075,
          pointerEvents: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          zIndex: 20,
        }}
      />

      {/* Style 4 Clean Header: subtle @whatif watermark only */}
      <div
        style={{
          position: 'absolute',
          top: 126,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontSize: 27,
          fontWeight: 500,
          letterSpacing: '0.02em',
          color: 'rgba(255, 255, 255, 0.36)',
          zIndex: 10,
        }}
      >
        {handle}
      </div>

      {/* Main kinetic scene stage (safe-zone padded) */}
      <AbsoluteFill
        style={{
          padding: '220px 88px 430px 88px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 5,
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Raw non-box word-by-word synced kinetic subtitle */}
      <div
        style={{
          position: 'absolute',
          bottom: 245,
          left: 84,
          right: 84,
          minHeight: 118,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          zIndex: 12,
        }}
      >
        {activeChunk && (
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 44,
              fontWeight: 700,
              lineHeight: 1.32,
              letterSpacing: '-0.01em',
              textShadow: '0 4px 22px rgba(0, 0, 0, 0.9)',
              maxWidth: 880,
            }}
          >
            {activeChunk.words.map((w, idx) => {
              const isSpoken = t >= w.start - 0.04;
              const isActive = t >= w.start - 0.04 && t <= w.end + 0.08;
              return (
                <span
                  key={`${w.start}-${idx}`}
                  style={{
                    color: isActive
                      ? accentColor
                      : isSpoken
                        ? '#ffffff'
                        : 'rgba(247, 247, 244, 0.48)',
                    display: 'inline-block',
                    marginRight: idx < activeChunk.words.length - 1 ? 12 : 0,
                    transform: isActive ? 'scale(1.04)' : 'scale(1)',
                  }}
                >
                  {w.word}
                </span>
              );
            })}
          </p>
        )}
      </div>
    </AbsoluteFill>
  );
};
