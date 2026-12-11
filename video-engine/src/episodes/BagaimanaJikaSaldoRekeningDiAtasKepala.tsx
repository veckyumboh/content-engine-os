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
import voData from './bagaimana-jika-saldo-rekening-di-atas-kepala.timings.json';

export const EPISODE_FPS = 30;
export const EPISODE_DURATION_FRAMES = Math.ceil((voData.durationSec + 0.8) * EPISODE_FPS);

// Palet Kehidupan / Umum (style-guide.md): Soft Lime + Soft Coral
const LIME = '#d9f99d';
const CORAL = '#fca5a5';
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

// Simple sketched head+shoulders figure centred at cx
const Person: React.FC<{ cx: number; base: number; color?: string }> = ({ cx, base, color = INK }) => (
  <g stroke={color} strokeWidth="4.5" strokeLinecap="round" fill="none">
    <circle cx={cx} cy={base - 52} r="15" />
    <path d={`M${cx - 26} ${base} C${cx - 26} ${base - 24}, ${cx - 14} ${base - 30}, ${cx} ${base - 30} C${cx + 14} ${base - 30}, ${cx + 26} ${base - 24}, ${cx + 26} ${base}`} />
  </g>
);

export const BagaimanaJikaSaldoRekeningDiAtasKepala: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Accent: Lime baseline, Coral during Hari 03 judgment beat
  const activeAccent = t >= 12.8 && t < 23.4 ? CORAL : LIME;

  const inS1 = t < 4.0;
  const inS2 = t >= 3.8 && t < 12.9;
  const inS3 = t >= 12.7 && t < 23.5;
  const inS4 = t >= 23.3 && t < 33.6;
  const inS5 = t >= 33.4;

  // Scene 2: balance bars rise above heads (staggered)
  const bar = (start: number, max: number) =>
    interpolate(t, [start, start + 0.9], [0, max], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Scene 3: crowd gathers around rich person, poor person drifts away
  const gather = interpolate(t, [16.6, 19.0], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const drift = interpolate(t, [19.4, 22.4], [0, 40], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Scene 4: mask crack grows
  const crack = interpolate(t, [27.0, 29.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const closingLineW = interpolate(t, [35.6, 36.4], [0, 220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <WhatIfShell handle="@whatif.media21" accentColor={activeAccent} words={words}>
      <Audio src={staticFile('episodes/bagaimana-jika-saldo-rekening-di-atas-kepala/vo.mp3')} />

      {/* ============ SCENE 1: HOOK (0 - 3.8s) ============ */}
      {inS1 && (
        <div style={sceneBox(sceneOpacity(t, 0, 4.0), 0)}>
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
              fontSize: 68,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              ...fadeSlide(frame, fps, 0.85, 28),
            }}
          >
            saldo rekening lo kelihatan
            <br />
            melayang di atas kepala
          </h1>
          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 128,
              lineHeight: 0.96,
              color: LIME,
              marginTop: 12,
              ...fadeSlide(frame, fps, 2.6, 34),
            }}
          >
            setiap orang?
          </div>
          <div
            style={{
              width: interpolate(t, [3.0, 3.6], [0, 200], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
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

      {/* ============ SCENE 2: HARI 01 (3.8 - 12.7s) ============ */}
      {inS2 && (
        <div style={sceneBox(sceneOpacity(t, 3.85, 12.9))}>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 32,
              fontWeight: 500,
              letterSpacing: '0.02em',
              color: 'rgba(247, 247, 244, 0.62)',
              ...fadeSlide(frame, fps, 3.95, 18),
            }}
          >
            Semua orang masih lihat-lihatan
          </p>
          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 150,
              lineHeight: 0.88,
              color: LIME,
              ...fadeSlide(frame, fps, 4.1, 34),
            }}
          >
            Hari 01
          </div>

          {/* Raw-ink SVG: three people, balance bars rising above their heads */}
          <svg
            width="400"
            height="190"
            viewBox="0 0 400 190"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginTop: 2, ...fadeSlide(frame, fps, 4.9, 18) }}
          >
            <line x1="30" y1="178" x2="370" y2="178" stroke={INK} strokeWidth="3.5" strokeLinecap="round" opacity="0.45" />
            <Person cx={90} base={178} />
            <Person cx={200} base={178} />
            <Person cx={310} base={178} />
            <rect x="82" y={96 - bar(7.4, 78)} width="16" height={bar(7.4, 78)} fill={LIME} />
            <rect x="192" y={96 - bar(8.4, 40)} width="16" height={bar(8.4, 40)} fill={INK} opacity="0.85" />
            <rect x="302" y={96 - bar(9.0, 12)} width="16" height={bar(9.0, 12)} fill={CORAL} />
          </svg>

          <div style={{ ...ledgerStyle('217, 249, 157'), marginTop: 6 }}>
            <Row n="01" text="Ada yang angkanya tujuh digit" color={LIME} frame={frame} fps={fps} at={7.1} />
            <Row n="02" text="Ada yang tinggal puluhan ribu" color={LIME} frame={frame} fps={fps} at={8.6} />
            <Row n="03" text="Obrolan kantor jadi canggung" color={LIME} frame={frame} fps={fps} at={10.4} last />
          </div>
        </div>
      )}

      {/* ============ SCENE 3: HARI 03 (12.7 - 23.4s) ============ */}
      {inS3 && (
        <div style={sceneBox(sceneOpacity(t, 12.75, 23.5))}>
          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 46,
              color: 'rgba(217, 249, 157, 0.34)',
              ...fadeSlide(frame, fps, 12.85, 12),
            }}
          >
            Hari 01
          </div>
          <div
            style={{
              width: 2,
              height: interpolate(t, [12.85, 13.45], [0, 56], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
              background: 'linear-gradient(180deg, rgba(217,249,157,0.35), rgba(252,165,165,0.9))',
            }}
          />
          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 156,
              lineHeight: 0.88,
              color: CORAL,
              ...fadeSlide(frame, fps, 13.2, 32),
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
              ...fadeSlide(frame, fps, 14.2, 20),
            }}
          >
            Orang dinilai dari angkanya
          </div>

          {/* Raw-ink SVG: crowd gathers around the tall bar, low-balance person drifts away */}
          <svg
            width="460"
            height="176"
            viewBox="0 0 460 176"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginTop: 2, ...fadeSlide(frame, fps, 15.4, 18) }}
          >
            <line x1="20" y1="164" x2="440" y2="164" stroke={INK} strokeWidth="3.5" strokeLinecap="round" opacity="0.45" />
            {/* rich person with tall bar */}
            <Person cx={120} base={164} color={LIME} />
            <rect x="112" y="16" width="16" height="66" fill={LIME} />
            {/* crowd moving toward rich person */}
            <Person cx={380 - gather * 190} base={164} />
            <Person cx={440 - gather * 230} base={164} />
            {/* poor person drifting away */}
            <g transform={`translate(${drift}, 0)`}>
              <Person cx={300} base={164} color={CORAL} />
              <rect x="292" y="88" width="16" height="10" fill={CORAL} />
            </g>
          </svg>

          <div style={{ ...ledgerStyle('252, 165, 165'), marginTop: 6 }}>
            <Row n="01" text="Saldo besar, teman baru berdatangan" color={CORAL} frame={frame} fps={fps} at={16.6} />
            <Row n="02" text="Saldo tipis, mulai dijauhi" color={CORAL} frame={frame} fps={fps} at={18.8} />
            <Row n="03" text="Undangan nongkrong ikut disaring" color={CORAL} frame={frame} fps={fps} at={21.0} last />
          </div>
        </div>
      )}

      {/* ============ SCENE 4: SISI LAIN (23.3 - 33.5s) ============ */}
      {inS4 && (
        <div style={sceneBox(sceneOpacity(t, 23.35, 33.6), 26)}>
          <div style={fadeSlide(frame, fps, 23.45, 24)}>
            <div
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 54,
                fontWeight: 600,
                lineHeight: 1.14,
                color: '#ffffff',
              }}
            >
              Tapi ada
            </div>
            <div
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: 'italic',
                fontSize: 96,
                color: LIME,
                lineHeight: 1.04,
                marginTop: 6,
                ...fadeSlide(frame, fps, 23.8, 20),
              }}
            >
              sisi lain.
            </div>
          </div>

          {/* Raw-ink SVG: a pretend-rich mask cracking apart */}
          <svg
            width="190"
            height="140"
            viewBox="0 0 190 140"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ ...fadeSlide(frame, fps, 25.2, 18) }}
          >
            <path
              d="M40 36 C40 12, 150 12, 150 36 C150 84, 120 122, 95 122 C70 122, 40 84, 40 36 Z"
              stroke={INK}
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <path d="M66 52 C74 46, 86 46, 92 54" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
            <path d="M98 54 C104 46, 116 46, 124 52" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
            <path d="M78 92 C88 100, 102 100, 112 92" stroke={LIME} strokeWidth="4" strokeLinecap="round" />
            <path
              d={`M110 14 L${110 - 12 * crack} ${14 + 36 * crack} L${110 + 8 * crack} ${14 + 62 * crack} L${100 - 6 * crack} ${14 + 100 * crack}`}
              stroke={CORAL}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div style={{ ...ledgerStyle('217, 249, 157'), maxWidth: 760 }}>
            <Row n="01" text="Pura-pura kaya nggak laku lagi" color={LIME} frame={frame} fps={fps} at={25.9} big />
            <Row n="02" text="Cicilan gengsi kelihatan sia-sia" color={LIME} frame={frame} fps={fps} at={28.0} big />
            <Row n="03" text="Orang kaya yang sederhana ketahuan" color={LIME} frame={frame} fps={fps} at={30.4} big last />
          </div>
        </div>
      )}

      {/* ============ SCENE 5: CLOSING (33.4 - END) ============ */}
      {inS5 && (
        <div style={sceneBox(sceneOpacity(t, 33.45, voData.durationSec + 1.0))}>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 33,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.68)',
              ...fadeSlide(frame, fps, 33.55, 18),
            }}
          >
            Dunia yang jujur soal uang
          </p>
          <div style={{ width: closingLineW, height: 2, background: 'rgba(217, 249, 157, 0.55)' }} />
          <h2
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 62,
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              maxWidth: 840,
              ...fadeSlide(frame, fps, 37.6, 26),
            }}
          >
            Nilai orang dikecilkan jadi{' '}
            <em style={{ fontStyle: 'italic', color: CORAL }}>satu angka.</em>
          </h2>
          <SceneIllustration
            src={staticFile('episodes/bagaimana-jika-saldo-rekening-di-atas-kepala/scene-05.jpg')}
            startSec={36.0}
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
              ...fadeSlide(frame, fps, 40.4, 16),
            }}
          >
            Dunia kayak gitu bakal lebih jujur, atau makin kejam?
          </p>
        </div>
      )}
    </WhatIfShell>
  );
};
