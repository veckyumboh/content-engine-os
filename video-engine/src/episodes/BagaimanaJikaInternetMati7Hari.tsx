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
import voData from './bagaimana-jika-internet-mati-7-hari.timings.json';

export const EPISODE_FPS = 30;
export const EPISODE_DURATION_FRAMES = Math.ceil((voData.durationSec + 0.8) * EPISODE_FPS);

// Palet Sains / Kejadian Global (style-guide.md): Ice Blue + Warm Sand
const ICE = '#7dd3fc';
const SAND = '#fde68a';
const INK = '#F4F1EA';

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

const sceneBox = (opacity: number, gap = 18): React.CSSProperties => ({
  position: 'absolute',
  inset: 0,
  padding: '220px 88px 430px 88px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap,
  opacity,
});

interface RowProps {
  n: string;
  text: string;
  color: string;
  frame: number;
  fps: number;
  at: number;
  last?: boolean;
  big?: boolean;
}

const Row: React.FC<RowProps> = ({ n, text, color, frame, fps, at, last, big }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: big ? '92px 1fr' : '88px 1fr',
      alignItems: 'baseline',
      padding: big ? '24px 8px' : '17px 8px',
      borderBottom: last ? undefined : '1px solid rgba(247, 247, 244, 0.13)',
      ...fadeSlide(frame, fps, at, 18),
    }}
  >
    <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: big ? 52 : 42, color }}>{n}</span>
    <span style={{ fontSize: big ? 34 : 31, fontWeight: 700, color: '#ffffff' }}>{text}</span>
  </div>
);

const ledgerStyle = (rgb: string): React.CSSProperties => ({
  width: '100%',
  maxWidth: 750,
  borderTop: `1.5px solid rgba(${rgb}, 0.3)`,
  borderBottom: `1.5px solid rgba(${rgb}, 0.3)`,
  textAlign: 'left',
});

export const BagaimanaJikaInternetMati7Hari: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Accent: Ice Blue baseline, Warm Sand during the "kota lumpuh" beat (Hari 03)
  const activeAccent = t >= 13.95 && t < 24.1 ? SAND : ICE;

  const inS1 = t < 4.6;
  const inS2 = t >= 4.4 && t < 14.1;
  const inS3 = t >= 13.9 && t < 24.3;
  const inS4 = t >= 24.1 && t < 32.5;
  const inS5 = t >= 32.3;

  // Scene 2: QRIS scan line sweeping + failing
  const scanY = 28 + ((Math.sin(t * 3.4) + 1) / 2) * 92;

  // Scene 3: city windows going dark one by one
  const lit = (start: number) => (t < start ? 1 : 0.12);

  // Scene 4: soft lamp glow breathing
  const glow = 0.55 + Math.sin(t * 2.4) * 0.2;

  const closingLineW = interpolate(t, [34.6, 35.4], [0, 220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <WhatIfShell handle="@whatif.media21" accentColor={activeAccent} words={words}>
      <Audio src={staticFile('episodes/bagaimana-jika-internet-mati-7-hari/vo.mp3')} />

      {/* ============ SCENE 1: HOOK (0 - 4.4s) ============ */}
      {inS1 && (
        <div style={{ ...sceneBox(sceneOpacity(t, 0, 4.6), 0) }}>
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
            besok pagi internet
            <br />
            di seluruh dunia mati
          </h1>
          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 128,
              lineHeight: 0.96,
              color: ICE,
              marginTop: 12,
              ...fadeSlide(frame, fps, 2.5, 34),
            }}
          >
            selama 7 hari?
          </div>
          <div
            style={{
              width: interpolate(t, [3.2, 3.9], [0, 200], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
              height: 2,
              background: 'rgba(125, 211, 252, 0.55)',
              marginTop: 28,
              marginBottom: 10,
            }}
          />
          <div style={{ marginTop: 4, ...fadeSlide(frame, fps, 1.35, 24) }}>
            <ZineKid mood="shocked" accentColor={ICE} symbol="?" scale={0.54} />
          </div>
        </div>
      )}

      {/* ============ SCENE 2: JAM 01 (4.4 - 13.95s) ============ */}
      {inS2 && (
        <div style={sceneBox(sceneOpacity(t, 4.45, 14.0))}>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 32,
              fontWeight: 500,
              letterSpacing: '0.02em',
              color: 'rgba(247, 247, 244, 0.62)',
              ...fadeSlide(frame, fps, 4.55, 18),
            }}
          >
            Kebanyakan orang masih santai
          </p>
          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 150,
              lineHeight: 0.88,
              color: ICE,
              ...fadeSlide(frame, fps, 4.7, 34),
            }}
          >
            Jam 01
          </div>

          {/* Raw-ink SVG: QRIS-style scan square with a sweeping line and a failed X */}
          <svg
            width="300"
            height="170"
            viewBox="0 0 300 170"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginTop: 2, ...fadeSlide(frame, fps, 5.4, 18) }}
          >
            <g stroke={INK} strokeWidth="5" strokeLinecap="round">
              <path d="M70 34 V16 H88" />
              <path d="M212 16 H230 V34" />
              <path d="M70 136 V154 H88" />
              <path d="M212 154 H230 V136" />
            </g>
            <g fill={INK} opacity="0.85">
              <rect x="100" y="42" width="26" height="26" />
              <rect x="174" y="42" width="26" height="26" />
              <rect x="100" y="102" width="26" height="26" />
              <rect x="146" y="76" width="14" height="14" />
              <rect x="170" y="100" width="14" height="14" />
            </g>
            <line x1="78" y1={scanY + 8} x2="222" y2={scanY + 8} stroke={ICE} strokeWidth="4" strokeLinecap="round" />
            {t >= 11.3 && (
              <g stroke={SAND} strokeWidth="7" strokeLinecap="round">
                <line x1="132" y1="58" x2="168" y2="112" />
                <line x1="168" y1="58" x2="132" y2="112" />
              </g>
            )}
          </svg>

          <div style={{ ...ledgerStyle('125, 211, 252'), marginTop: 6 }}>
            <Row n="01" text="Dikira gangguan biasa" color={ICE} frame={frame} fps={fps} at={7.5} />
            <Row n="02" text="QRIS nggak bisa dipindai" color={ICE} frame={frame} fps={fps} at={10.9} />
            <Row n="03" text="M-banking nggak mau kebuka" color={ICE} frame={frame} fps={fps} at={12.4} last />
          </div>
        </div>
      )}

      {/* ============ SCENE 3: HARI 03 (13.95 - 24.1s) ============ */}
      {inS3 && (
        <div style={sceneBox(sceneOpacity(t, 13.95, 24.2))}>
          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 46,
              color: 'rgba(125, 211, 252, 0.34)',
              ...fadeSlide(frame, fps, 14.0, 12),
            }}
          >
            Jam 01
          </div>
          <div
            style={{
              width: 2,
              height: interpolate(t, [14.0, 14.6], [0, 56], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
              background: 'linear-gradient(180deg, rgba(125,211,252,0.35), rgba(253,230,138,0.9))',
            }}
          />
          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 156,
              lineHeight: 0.88,
              color: SAND,
              ...fadeSlide(frame, fps, 14.3, 32),
            }}
          >
            Hari 03
          </div>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 35,
              fontWeight: 700,
              color: '#ffffff',
              ...fadeSlide(frame, fps, 15.2, 20),
            }}
          >
            Kota mulai terasa beda
          </div>

          {/* Raw-ink SVG: skyline whose windows go dark one by one */}
          <svg
            width="440"
            height="170"
            viewBox="0 0 440 170"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginTop: 2, ...fadeSlide(frame, fps, 15.8, 18) }}
          >
            <line x1="20" y1="150" x2="420" y2="150" stroke={INK} strokeWidth="3.5" strokeLinecap="round" opacity="0.5" />
            <rect x="46" y="64" width="84" height="86" stroke={INK} strokeWidth="4.5" />
            <rect x="152" y="26" width="104" height="124" stroke={INK} strokeWidth="4.5" />
            <rect x="278" y="78" width="96" height="72" stroke={INK} strokeWidth="4.5" />
            <g fill={SAND}>
              <rect x="64" y="82" width="18" height="18" opacity={lit(16.9)} />
              <rect x="94" y="82" width="18" height="18" opacity={lit(18.3)} />
              <rect x="174" y="48" width="18" height="18" opacity={lit(17.6)} />
              <rect x="214" y="48" width="18" height="18" opacity={lit(19.4)} />
              <rect x="174" y="92" width="18" height="18" opacity={lit(21.0)} />
              <rect x="214" y="92" width="18" height="18" opacity={lit(22.2)} />
              <rect x="298" y="98" width="18" height="18" opacity={lit(20.2)} />
              <rect x="334" y="98" width="18" height="18" opacity={lit(23.0)} />
            </g>
          </svg>

          <div style={{ ...ledgerStyle('253, 230, 138'), marginTop: 6 }}>
            <Row n="01" text="Ojol berhenti jalan" color={SAND} frame={frame} fps={fps} at={16.9} />
            <Row n="02" text="Kantor nggak bisa kerja" color={SAND} frame={frame} fps={fps} at={18.3} />
            <Row n="03" text="Balik ke kertas & uang tunai" color={SAND} frame={frame} fps={fps} at={20.3} last />
          </div>
        </div>
      )}

      {/* ============ SCENE 4: SISI LAIN (24.1 - 32.4s) ============ */}
      {inS4 && (
        <div style={sceneBox(sceneOpacity(t, 24.15, 32.5), 28)}>
          <div style={fadeSlide(frame, fps, 24.25, 24)}>
            <div
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 54,
                fontWeight: 600,
                lineHeight: 1.14,
                color: '#ffffff',
              }}
            >
              Anehnya, ada
            </div>
            <div
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: 'italic',
                fontSize: 96,
                color: ICE,
                lineHeight: 1.04,
                marginTop: 6,
                ...fadeSlide(frame, fps, 25.1, 20),
              }}
            >
              sisi lain.
            </div>
          </div>

          {/* Raw-ink SVG: quiet street lamp with breathing glow */}
          <svg
            width="160"
            height="130"
            viewBox="0 0 160 130"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ ...fadeSlide(frame, fps, 26.0, 18) }}
          >
            <circle cx="80" cy="34" r="30" fill={ICE} opacity={glow * 0.35} />
            <path d="M64 44 V26 C64 14 96 14 96 26 V44 Z" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
            <line x1="80" y1="44" x2="80" y2="112" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
            <line x1="58" y1="114" x2="102" y2="114" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            <line x1="70" y1="30" x2="90" y2="30" stroke={ICE} strokeWidth="4" strokeLinecap="round" />
          </svg>

          <div style={{ ...ledgerStyle('125, 211, 252'), maxWidth: 760 }}>
            <Row n="01" text="Jalanan lebih rame ngobrol" color={ICE} frame={frame} fps={fps} at={27.1} big />
            <Row n="02" text="Tetangga saling kenal lagi" color={ICE} frame={frame} fps={fps} at={28.8} big />
            <Row n="03" text="Malam terasa jauh lebih tenang" color={ICE} frame={frame} fps={fps} at={30.5} big last />
          </div>
        </div>
      )}

      {/* ============ SCENE 5: CLOSING (32.3 - END) ============ */}
      {inS5 && (
        <div style={sceneBox(sceneOpacity(t, 32.35, voData.durationSec + 1.0))}>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 33,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.68)',
              ...fadeSlide(frame, fps, 32.45, 18),
            }}
          >
            Seminggu tanpa internet nunjukin
          </p>
          <div style={{ width: closingLineW, height: 2, background: 'rgba(253, 230, 138, 0.55)' }} />
          <h2
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 62,
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              maxWidth: 840,
              ...fadeSlide(frame, fps, 35.9, 26),
            }}
          >
            Hidup lo bergantung sama{' '}
            <em style={{ fontStyle: 'italic', color: SAND }}>satu sinyal.</em>
          </h2>
          <SceneIllustration
            src={staticFile('episodes/bagaimana-jika-internet-mati-7-hari/scene-05.jpg')}
            startSec={34.8}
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
              ...fadeSlide(frame, fps, 39.2, 16),
            }}
          >
            Panik di jam pertama, atau malah lega istirahat dari HP?
          </p>
        </div>
      )}
    </WhatIfShell>
  );
};
