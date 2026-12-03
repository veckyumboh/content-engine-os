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
import voData from './bagaimana-jika-pekerjaan-digantikan-ai.timings.json';

export const EPISODE_FPS = 30;
export const EPISODE_DURATION_FRAMES = Math.ceil((voData.durationSec + 0.8) * EPISODE_FPS);

const LIME = '#d9f99d';
const CORAL = '#fca5a5';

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

export const BagaimanaJikaPekerjaanDigantikanAI: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Accent shifts to Soft Coral during panic & reality check (11.75s - 29.83s)
  const activeAccent = t >= 11.75 && t < 29.83 ? CORAL : LIME;

  const inS1 = t < 4.13;
  const inS2 = t >= 3.97 && t < 11.83;
  const inS3 = t >= 11.67 && t < 21.37;
  const inS4 = t >= 21.21 && t < 29.91;
  const inS5 = t >= 29.75;

  // Scene 2 animated steam wave
  const steamShift = Math.sin((frame / fps) * 3.2) * 5;

  // Scene 3 animated draining hourglass sand (0 -> 1 over Scene 3)
  const drain = interpolate(t, [13.0, 20.5], [0.1, 0.92], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Closing hairline draw
  const closingLineW = interpolate(t, [31.5, 32.3], [0, 220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <WhatIfShell handle="@whatif.media21" accentColor={activeAccent} words={words}>
      <Audio src={staticFile('episodes/bagaimana-jika-pekerjaan-digantikan-ai/vo.mp3')} />

      {/* ============ SCENE 1: HOOK (0.00 - 4.05s) ============ */}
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
            opacity: sceneOpacity(t, 0, 4.09),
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
              fontSize: 76,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              ...fadeSlide(frame, fps, 0.75, 28),
            }}
          >
            besok pagi kerjaan lo
            <br />
            resmi
          </h1>

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 136,
              lineHeight: 0.96,
              color: LIME,
              marginTop: 12,
              ...fadeSlide(frame, fps, 2.75, 34),
            }}
          >
            digantikan AI?
          </div>

          <div
            style={{
              width: interpolate(t, [2.9, 3.6], [0, 200], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              height: 2,
              background: 'rgba(217, 249, 157, 0.55)',
              marginTop: 28,
              marginBottom: 10,
            }}
          />

          <div style={{ marginTop: 4, ...fadeSlide(frame, fps, 1.35, 24) }}>
            <ZineKid mood="shocked" accentColor={LIME} symbol="?" scale={0.54} />
          </div>
        </div>
      )}

      {/* ============ SCENE 2: HARI 01 (4.05 - 11.75s) ============ */}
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
            gap: 20,
            opacity: sceneOpacity(t, 4.05, 11.79),
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 32,
              fontWeight: 500,
              letterSpacing: '0.02em',
              color: 'rgba(247, 247, 244, 0.62)',
              ...fadeSlide(frame, fps, 4.15, 18),
            }}
          >
            Rasanya campur aduk
          </p>

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 152,
              lineHeight: 0.88,
              color: LIME,
              ...fadeSlide(frame, fps, 4.25, 34),
            }}
          >
            Hari 01
          </div>

          {/* Animated Raw-Ink Zine SVG: muted alarm clock + steaming mug */}
          <svg
            width="440"
            height="210"
            viewBox="0 0 440 210"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginTop: 4, ...fadeSlide(frame, fps, 4.8, 18) }}
          >
            {/* Desk hairline */}
            <line x1="40" y1="184" x2="400" y2="184" stroke="#F4F1EA" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
            {/* Alarm clock */}
            <circle cx="152" cy="126" r="50" stroke="#F4F1EA" strokeWidth="5" fill="#141519" />
            <path d="M112 86 C100 72, 118 58, 132 70" stroke="#F4F1EA" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M192 86 C204 72, 186 58, 172 70" stroke="#F4F1EA" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="152" y1="126" x2="152" y2="98" stroke="#F4F1EA" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="152" y1="126" x2="174" y2="136" stroke="#F4F1EA" strokeWidth="4.5" strokeLinecap="round" />
            {/* Diagonal Soft Lime mute slash */}
            <line x1="104" y1="170" x2="202" y2="82" stroke={LIME} strokeWidth="5.5" strokeLinecap="round" />

            {/* Coffee mug */}
            <rect x="268" y="106" width="66" height="76" rx="10" stroke="#F4F1EA" strokeWidth="5" fill="#141519" />
            <path d="M334 122 C356 122, 356 158, 334 158" stroke="#F4F1EA" strokeWidth="5" strokeLinecap="round" />
            {/* Animated Soft Lime steam */}
            <path
              d={`M288 94 C${282 + steamShift} 76, ${296 - steamShift} 62, 288 44`}
              stroke={LIME}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d={`M312 92 C${318 - steamShift} 72, ${304 + steamShift} 56, 312 38`}
              stroke={LIME}
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          <div
            style={{
              width: '100%',
              maxWidth: 740,
              borderTop: '1.5px solid rgba(217, 249, 157, 0.28)',
              borderBottom: '1.5px solid rgba(217, 249, 157, 0.28)',
              marginTop: 6,
              textAlign: 'left',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '88px 1fr',
                alignItems: 'baseline',
                padding: '18px 8px',
                borderBottom: '1px solid rgba(247, 247, 244, 0.12)',
                ...fadeSlide(frame, fps, 7.05, 18),
              }}
            >
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 44, color: LIME }}>01</span>
              <span style={{ fontSize: 32, fontWeight: 700, color: '#ffffff' }}>Nggak ada lagi rapat panjang</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '88px 1fr',
                alignItems: 'baseline',
                padding: '18px 8px',
                borderBottom: '1px solid rgba(247, 247, 244, 0.12)',
                ...fadeSlide(frame, fps, 8.58, 18),
              }}
            >
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 44, color: LIME }}>02</span>
              <span style={{ fontSize: 32, fontWeight: 700, color: '#ffffff' }}>Nol revisi tengah malam</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '88px 1fr',
                alignItems: 'baseline',
                padding: '18px 8px',
                ...fadeSlide(frame, fps, 10.05, 18),
              }}
            >
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 44, color: LIME }}>03</span>
              <span style={{ fontSize: 32, fontWeight: 700, color: '#ffffff' }}>Alarm pagi bisa lo matiin</span>
            </div>
          </div>
        </div>
      )}

      {/* ============ SCENE 3: BULAN 03 / TWIST (11.75 - 21.29s) ============ */}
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
            opacity: sceneOpacity(t, 11.75, 21.33),
          }}
        >
          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 46,
              color: 'rgba(217, 249, 157, 0.34)',
              ...fadeSlide(frame, fps, 11.82, 12),
            }}
          >
            Hari 01
          </div>

          <div
            style={{
              width: 2,
              height: interpolate(t, [11.85, 12.45], [0, 56], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              background: 'linear-gradient(180deg, rgba(217,249,157,0.35), rgba(252,165,165,0.88))',
            }}
          />

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 158,
              lineHeight: 0.88,
              color: CORAL,
              ...fadeSlide(frame, fps, 12.3, 32),
            }}
          >
            Bulan 03
          </div>

          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 36,
              fontWeight: 700,
              color: '#ffffff',
              ...fadeSlide(frame, fps, 13.4, 20),
            }}
          >
            Baru kerasa paniknya
          </div>

          {/* Animated Raw-Ink Zine SVG: draining hourglass */}
          <svg
            width="240"
            height="220"
            viewBox="0 0 240 220"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginTop: 6, ...fadeSlide(frame, fps, 14.5, 18) }}
          >
            <line x1="56" y1="22" x2="184" y2="22" stroke="#F4F1EA" strokeWidth="6" strokeLinecap="round" />
            <line x1="56" y1="198" x2="184" y2="198" stroke="#F4F1EA" strokeWidth="6" strokeLinecap="round" />
            {/* Glass bulbs */}
            <path
              d="M72 24 C72 78, 112 96, 114 110 C112 124, 72 142, 72 196 M168 24 C168 78, 128 96, 126 110 C128 124, 168 142, 168 196"
              stroke="#F4F1EA"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {/* Top sand shrinking */}
            <polygon
              points={`${86 + drain * 26},${42 + drain * 56} ${154 - drain * 26},${42 + drain * 56} 120,104`}
              fill={CORAL}
              opacity="0.82"
            />
            {/* Falling stream */}
            <line x1="120" y1="108" x2="120" y2="190" stroke={CORAL} strokeWidth="3" strokeDasharray="5 5" />
            {/* Bottom sand pile growing */}
            <polygon
              points={`82,194 158,194 120,${190 - drain * 52}`}
              fill={CORAL}
              opacity="0.72"
            />
          </svg>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 22,
              fontSize: 30,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.86)',
            }}
          >
            <span style={fadeSlide(frame, fps, 14.85, 16)}>Tabungan menipis</span>
            <span style={{ opacity: t >= 16.5 ? 0.4 : 0 }}>·</span>
            <span style={fadeSlide(frame, fps, 16.5, 16)}>Lowongan hilang</span>
          </div>

          <p
            style={{
              fontFamily: "'Fraunces', serif",
              fontStyle: 'italic',
              fontSize: 38,
              fontWeight: 500,
              color: CORAL,
              marginTop: 6,
              maxWidth: 740,
              lineHeight: 1.24,
              ...fadeSlide(frame, fps, 18.4, 20),
            }}
          >
            “Pengalaman bertahun-tahun terasa nggak berlaku.”
          </p>
        </div>
      )}

      {/* ============ SCENE 4: FAKTA SEBENARNYA (21.29 - 29.83s) ============ */}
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
            gap: 32,
            opacity: sceneOpacity(t, 21.29, 29.87),
          }}
        >
          <div style={fadeSlide(frame, fps, 21.4, 24)}>
            <div
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 56,
                fontWeight: 600,
                lineHeight: 1.14,
                color: '#ffffff',
              }}
            >
              AI jarang menggantikan
            </div>
            <div
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: 'italic',
                fontSize: 80,
                color: 'rgba(247, 247, 244, 0.44)',
                textDecoration: 'line-through',
                textDecorationColor: CORAL,
                textDecorationThickness: '3px',
                lineHeight: 1.06,
                marginTop: 6,
              }}
            >
              satu profesi utuh.
            </div>
          </div>

          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 30,
              fontWeight: 500,
              color: CORAL,
              marginTop: 6,
              ...fadeSlide(frame, fps, 25.0, 16),
            }}
          >
            Yang paling cepat tersingkir:
          </p>

          <div
            style={{
              width: '100%',
              maxWidth: 760,
              borderTop: '1.5px solid rgba(252, 165, 165, 0.34)',
              borderBottom: '1.5px solid rgba(252, 165, 165, 0.34)',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '96px 1fr',
                alignItems: 'baseline',
                padding: '28px 8px',
                borderBottom: '1px solid rgba(247, 247, 244, 0.14)',
                ...fadeSlide(frame, fps, 25.6, 20),
              }}
            >
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 54, color: CORAL }}>01</span>
              <span style={{ fontSize: 36, fontWeight: 700, color: '#ffffff' }}>Tugas yang repetitif</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '96px 1fr',
                alignItems: 'baseline',
                padding: '28px 8px',
                ...fadeSlide(frame, fps, 27.65, 20),
              }}
            >
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 54, color: CORAL }}>02</span>
              <span style={{ fontSize: 36, fontWeight: 700, color: '#ffffff' }}>Orang yang menolak belajar AI</span>
            </div>
          </div>
        </div>
      )}

      {/* ============ SCENE 5: CLOSING & HYBRID ILLUSTRATION (29.83 - END) ============ */}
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
            opacity: sceneOpacity(t, 29.83, voData.durationSec + 1.0),
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 33,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.68)',
              ...fadeSlide(frame, fps, 29.95, 18),
            }}
          >
            Bukan soal lo lawan mesin.
          </p>

          <div
            style={{
              width: closingLineW,
              height: 2,
              background: 'rgba(217, 249, 157, 0.55)',
            }}
          />

          <h2
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 66,
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              maxWidth: 820,
              ...fadeSlide(frame, fps, 31.9, 26),
            }}
          >
            Jadilah orang yang{' '}
            <em style={{ fontStyle: 'italic', color: LIME }}>mengendalikannya.</em>
          </h2>

          <SceneIllustration
            src={staticFile('episodes/bagaimana-jika-pekerjaan-digantikan-ai/scene-04.jpg')}
            startSec={31.5}
            width={560}
            height={380}
            motion="zoom-in"
          />

          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 28,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.56)',
              ...fadeSlide(frame, fps, 34.9, 16),
            }}
          >
            Profesi apa yang paling mustahil digantikan AI? Tulis di komentar.
          </p>
        </div>
      )}
    </WhatIfShell>
  );
};
