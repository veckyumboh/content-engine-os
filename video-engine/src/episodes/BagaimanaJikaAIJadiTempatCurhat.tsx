import React from 'react';
import {
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { WhatIfShell, WordTiming } from '../components/WhatIfShell';
import { ZineKid } from '../components/ZineKid';
import { SceneIllustration } from '../components/SceneIllustration';
import voData from './bagaimana-jika-ai-jadi-tempat-curhat.timings.json';

export const EPISODE_FPS = 30;
export const EPISODE_DURATION_FRAMES = Math.ceil((voData.durationSec + 0.8) * EPISODE_FPS);

// Palet Tech / Pop Culture (style-guide.md): Electric Mint + Soft Violet
const MINT = '#5eead4';
const VIOLET = '#c4b5fd';

const words: WordTiming[] = voData.words;

function fadeSlide(frame: number, fps: number, startSec: number, distance = 24) {
  const startFrame = Math.round(startSec * fps);
  const progress = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 18, stiffness: 130, mass: 0.88 },
  });
  const opacity = interpolate(progress, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(progress, [0, 1], [distance, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return { opacity, transform: `translateY(${translateY}px)` };
}

function sceneOpacity(t: number, start: number, end: number) {
  const fadeIn = interpolate(t, [start, start + 0.22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(t, [end - 0.22, end], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return Math.min(fadeIn, fadeOut);
}

export const BagaimanaJikaAIJadiTempatCurhat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Accent shifts: Hook & Awalnya (MINT) -> Tahun 02 & Masalahnya (VIOLET) -> Closing (MINT)
  const activeAccent = t >= 13.85 && t < 31.83 ? VIOLET : MINT;

  const inS1 = t < 4.07;
  const inS2 = t >= 3.91 && t < 13.93;
  const inS3 = t >= 13.77 && t < 22.68;
  const inS4 = t >= 22.52 && t < 31.91;
  const inS5 = t >= 31.75;

  // Scene 2: animated typing dots wave
  const dot1Y = Math.sin((frame / fps) * 6.0) * 5;
  const dot2Y = Math.sin((frame / fps) * 6.0 - 1.1) * 5;
  const dot3Y = Math.sin((frame / fps) * 6.0 - 2.2) * 5;

  // Scene 3: two chat bubbles drifting apart
  const bubbleDrift = interpolate(t, [15.5, 22.0], [0, 26], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Closing hairline draw
  const closingLineW = interpolate(t, [33.5, 34.3], [0, 220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <WhatIfShell handle="@whatif.media21" accentColor={activeAccent} words={words}>
      <Audio src={staticFile('episodes/bagaimana-jika-ai-jadi-tempat-curhat/vo.mp3')} />

      {/* ============ SCENE 1: HOOK (0.00 - 3.99s) ============ */}
      {inS1 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '220px 88px 430px 88px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: sceneOpacity(t, 0, 4.03),
          }}
        >
          <p
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 58,
              color: 'rgba(247, 247, 244, 0.72)',
              marginBottom: 12,
              ...fadeSlide(frame, fps, 0.06, 22),
            }}
          >
            Bagaimana jika
          </p>

          <h1
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 70,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              ...fadeSlide(frame, fps, 0.85, 28),
            }}
          >
            AI jadi satu-satunya
            <br />
            tempat curhat lo
          </h1>

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 132,
              lineHeight: 0.96,
              color: MINT,
              marginTop: 12,
              ...fadeSlide(frame, fps, 2.85, 34),
            }}
          >
            seumur hidup?
          </div>

          <div
            style={{
              width: interpolate(t, [2.95, 3.65], [0, 200], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              height: 2,
              background: 'rgba(94, 234, 212, 0.55)',
              marginTop: 28,
              marginBottom: 10,
            }}
          />

          <div style={{ marginTop: 4, ...fadeSlide(frame, fps, 1.35, 24) }}>
            <ZineKid mood="thinking" accentColor={MINT} symbol="?" scale={0.54} />
          </div>
        </div>
      )}

      {/* ============ SCENE 2: 02:00 AM / NYAMAN BANGET (3.99 - 13.85s) ============ */}
      {inS2 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '220px 88px 430px 88px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 18,
            opacity: sceneOpacity(t, 3.99, 13.89),
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 32,
              fontWeight: 500,
              letterSpacing: '0.02em',
              color: 'rgba(247, 247, 244, 0.62)',
              ...fadeSlide(frame, fps, 4.1, 18),
            }}
          >
            Awalnya kerasa nyaman banget
          </p>

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 154,
              lineHeight: 0.88,
              color: MINT,
              ...fadeSlide(frame, fps, 5.95, 34),
            }}
          >
            02:00
          </div>

          {/* Animated Raw-Ink Zine SVG: late-night chat bubble with pulsing Electric Mint typing dots */}
          <svg
            width="380"
            height="148"
            viewBox="0 0 380 148"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginTop: 2, ...fadeSlide(frame, fps, 6.2, 18) }}
          >
            {/* Outer hand-drawn chat outline */}
            <path
              d="M66 28 C120 24, 260 24, 314 28 C326 30, 330 38, 330 50 L330 96 C330 108, 322 114, 310 114 L132 114 L92 134 L98 114 L70 114 C56 114, 50 108, 50 96 L50 50 C50 38, 54 30, 66 28 Z"
              stroke="#F4F1EA"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Three animated typing dots in Electric Mint */}
            <circle cx="152" cy={72 + dot1Y} r="8" fill={MINT} />
            <circle cx="190" cy={72 + dot2Y} r="8" fill={MINT} />
            <circle cx="228" cy={72 + dot3Y} r="8" fill={MINT} />
            {/* Small crescent moon on top-right */}
            <path
              d="M348 16 C338 20, 336 32, 344 40 C350 45, 358 44, 362 39 C354 40, 348 34, 348 26 C348 22, 350 18, 352 16 Z"
              stroke={MINT}
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>

          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 28,
              fontWeight: 600,
              color: MINT,
              marginTop: -6,
              ...fadeSlide(frame, fps, 7.75, 14),
            }}
          >
            Langsung dibalas dalam 2 detik
          </p>

          <div
            style={{
              width: '100%',
              maxWidth: 740,
              borderTop: '1.5px solid rgba(94, 234, 212, 0.28)',
              borderBottom: '1.5px solid rgba(94, 234, 212, 0.28)',
              marginTop: 6,
              textAlign: 'left',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '88px 1fr',
                alignItems: 'baseline',
                padding: '17px 8px',
                borderBottom: '1px solid rgba(247, 247, 244, 0.12)',
                ...fadeSlide(frame, fps, 9.6, 18),
              }}
            >
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 42, color: MINT }}>01</span>
              <span style={{ fontSize: 31, fontWeight: 700, color: '#ffffff' }}>Nggak pernah ngehakimi</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '88px 1fr',
                alignItems: 'baseline',
                padding: '17px 8px',
                borderBottom: '1px solid rgba(247, 247, 244, 0.12)',
                ...fadeSlide(frame, fps, 10.92, 18),
              }}
            >
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 42, color: MINT }}>02</span>
              <span style={{ fontSize: 31, fontWeight: 700, color: '#ffffff' }}>Nggak pernah capek</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '88px 1fr',
                alignItems: 'baseline',
                padding: '17px 8px',
                ...fadeSlide(frame, fps, 12.02, 18),
              }}
            >
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 42, color: MINT }}>03</span>
              <span style={{ fontSize: 31, fontWeight: 700, color: '#ffffff' }}>Selalu membenarkan perasaan lo</span>
            </div>
          </div>
        </div>
      )}

      {/* ============ SCENE 3: TAHUN 02 / PSYCHOLOGICAL SHIFT (13.85 - 22.60s) ============ */}
      {inS3 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '220px 88px 430px 88px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 18,
            opacity: sceneOpacity(t, 13.85, 22.64),
          }}
        >
          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 46,
              color: 'rgba(94, 234, 212, 0.34)',
              ...fadeSlide(frame, fps, 13.92, 12),
            }}
          >
            02:00
          </div>

          <div
            style={{
              width: 2,
              height: interpolate(t, [13.95, 14.55], [0, 56], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              background: 'linear-gradient(180deg, rgba(94,234,212,0.35), rgba(196,181,253,0.88))',
            }}
          />

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 156,
              lineHeight: 0.88,
              color: VIOLET,
              ...fadeSlide(frame, fps, 14.25, 32),
            }}
          >
            Tahun 02
          </div>

          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 35,
              fontWeight: 700,
              color: '#ffffff',
              ...fadeSlide(frame, fps, 15.45, 20),
            }}
          >
            Ada yang berubah di otak lo
          </div>

          {/* Animated Raw-Ink Zine SVG: human vs AI signal bubbles drifting apart */}
          <svg
            width="460"
            height="176"
            viewBox="0 0 460 176"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginTop: 4, ...fadeSlide(frame, fps, 16.0, 18) }}
          >
            {/* Left bubble (human: jagged honest wave) drifting left */}
            <g transform={`translate(${-bubbleDrift}, 0)`}>
              <rect x="64" y="34" width="136" height="88" rx="14" stroke="#F4F1EA" strokeWidth="4.5" />
              <path
                d="M84 82 L100 62 L116 94 L134 54 L152 90 L168 70 L180 78"
                stroke="#F4F1EA"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Center Soft Violet friction slash */}
            <line
              x1="230"
              y1="26"
              x2="230"
              y2="132"
              stroke={VIOLET}
              strokeWidth="3.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />

            {/* Right bubble (AI: smooth echo line) drifting right */}
            <g transform={`translate(${bubbleDrift}, 0)`}>
              <rect x="260" y="34" width="136" height="88" rx="14" stroke={VIOLET} strokeWidth="4.5" />
              <path
                d="M280 78 C298 62, 314 94, 330 78 C346 62, 362 94, 376 78"
                stroke={VIOLET}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </g>
          </svg>

          <p
            style={{
              fontFamily: "'Fraunces', serif",
              fontStyle: 'italic',
              fontSize: 38,
              fontWeight: 500,
              color: VIOLET,
              maxWidth: 760,
              lineHeight: 1.24,
              ...fadeSlide(frame, fps, 17.45, 20),
            }}
          >
            “Lo mulai gampang kesal sama manusia asli.”
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 22,
              fontSize: 30,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.86)',
              marginTop: 4,
            }}
          >
            <span style={fadeSlide(frame, fps, 19.7, 16)}>Nggak selalu setuju</span>
            <span style={{ opacity: t >= 21.15 ? 0.4 : 0 }}>·</span>
            <span style={fadeSlide(frame, fps, 21.15, 16)}>Nggak langsung paham</span>
          </div>
        </div>
      )}

      {/* ============ SCENE 4: BETAH VS TUMBUH (22.60 - 31.83s) ============ */}
      {inS4 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '220px 88px 430px 88px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 30,
            opacity: sceneOpacity(t, 22.6, 31.87),
          }}
        >
          <div style={fadeSlide(frame, fps, 22.75, 24)}>
            <div
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 54,
                fontWeight: 600,
                lineHeight: 1.14,
                color: '#ffffff',
              }}
            >
              AI didesain bikin lo betah,
            </div>
            <div
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: 'italic',
                fontSize: 82,
                color: VIOLET,
                lineHeight: 1.06,
                marginTop: 8,
                ...fadeSlide(frame, fps, 25.45, 20),
              }}
            >
              bukan bikin lo tumbuh.
            </div>
          </div>

          <div
            style={{
              width: '100%',
              maxWidth: 760,
              borderTop: '1.5px solid rgba(196, 181, 253, 0.34)',
              borderBottom: '1.5px solid rgba(196, 181, 253, 0.34)',
              textAlign: 'left',
              marginTop: 10,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '92px 1fr',
                alignItems: 'baseline',
                padding: '28px 8px',
                borderBottom: '1px solid rgba(247, 247, 244, 0.14)',
                ...fadeSlide(frame, fps, 27.1, 20),
              }}
            >
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 54, color: VIOLET }}>01</span>
              <span style={{ fontSize: 34, fontWeight: 700, color: '#ffffff' }}>Teman asli kadang bikin sakit hati</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '92px 1fr',
                alignItems: 'baseline',
                padding: '28px 8px',
                ...fadeSlide(frame, fps, 29.15, 20),
              }}
            >
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 54, color: VIOLET }}>02</span>
              <span style={{ fontSize: 34, fontWeight: 700, color: '#ffffff' }}>Dari situ lo belajar jujur &amp; dewasa</span>
            </div>
          </div>
        </div>
      )}

      {/* ============ SCENE 5: CLOSING & HYBRID ILLUSTRATION (31.83 - END) ============ */}
      {inS5 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '220px 88px 430px 88px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 18,
            opacity: sceneOpacity(t, 31.83, voData.durationSec + 1.0),
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 33,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.68)',
              ...fadeSlide(frame, fps, 31.95, 18),
            }}
          >
            Semakin nyaman curhat ke layar,
          </p>

          <div
            style={{
              width: closingLineW,
              height: 2,
              background: 'rgba(94, 234, 212, 0.55)',
            }}
          />

          <h2
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              maxWidth: 820,
              ...fadeSlide(frame, fps, 33.8, 26),
            }}
          >
            Semakin lo lupa caranya{' '}
            <em style={{ fontStyle: 'italic', color: MINT }}>didengar manusia.</em>
          </h2>

          <SceneIllustration
            src={staticFile('episodes/bagaimana-jika-ai-jadi-tempat-curhat/scene-05.jpg')}
            startSec={33.2}
            width={560}
            height={380}
            motion="zoom-in"
          />

          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 28,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.62)',
              maxWidth: 780,
              lineHeight: 1.35,
              ...fadeSlide(frame, fps, 37.25, 16),
            }}
          >
            Solusi paling aman, atau jebakan kesepian paling halus?
          </p>
        </div>
      )}
    </WhatIfShell>
  );
};
