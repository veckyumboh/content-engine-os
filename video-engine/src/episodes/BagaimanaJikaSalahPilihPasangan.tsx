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
import voData from './bagaimana-jika-salah-pilih-pasangan.timings.json';

export const EPISODE_FPS = 30;
export const EPISODE_DURATION_FRAMES = Math.ceil((voData.durationSec + 0.8) * EPISODE_FPS);

// Palet Hubungan Asmara (style-guide.md): Soft Rose + Warm Cream
const ROSE = '#fda4af';
const CREAM = '#fef08a';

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

export const BagaimanaJikaSalahPilihPasangan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Accent shifts: Hook (ROSE) -> Tahun 01 illusion (CREAM) -> Tahun 05 & Sunk Cost (ROSE) -> Closing (CREAM)
  const activeAccent =
    (t >= 4.05 && t < 12.09) || t >= 31.98 ? CREAM : ROSE;

  const inS1 = t < 4.13;
  const inS2 = t >= 3.97 && t < 12.17;
  const inS3 = t >= 12.01 && t < 22.82;
  const inS4 = t >= 22.66 && t < 32.06;
  const inS5 = t >= 31.9;

  // Scene 2: subtle breathing spark above linked rings
  const sparkScale = 0.92 + Math.sin((frame / fps) * 4.2) * 0.1;

  // Scene 3: two chairs drifting apart across a long table
  const drift = interpolate(t, [13.5, 22.0], [0, 34], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dividerHeight = interpolate(t, [14.2, 18.0], [0, 136], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Closing hairline draw
  const closingLineW = interpolate(t, [34.8, 35.6], [0, 220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <WhatIfShell handle="@whatif.media21" accentColor={activeAccent} words={words}>
      <Audio src={staticFile('episodes/bagaimana-jika-salah-pilih-pasangan/vo.mp3')} />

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
              fontSize: 70,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              ...fadeSlide(frame, fps, 0.82, 28),
            }}
          >
            lo baru sadar salah
            <br />
            pilih pasangan setelah
          </h1>

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 128,
              lineHeight: 0.96,
              color: ROSE,
              marginTop: 12,
              ...fadeSlide(frame, fps, 2.6, 34),
            }}
          >
            5 tahun menikah?
          </div>

          <div
            style={{
              width: interpolate(t, [2.75, 3.5], [0, 200], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              height: 2,
              background: 'rgba(253, 164, 175, 0.55)',
              marginTop: 28,
              marginBottom: 10,
            }}
          />

          <div style={{ marginTop: 4, ...fadeSlide(frame, fps, 1.35, 24) }}>
            <ZineKid mood="thinking" accentColor={ROSE} symbol="?" scale={0.54} />
          </div>
        </div>
      )}

      {/* ============ SCENE 2: TAHUN 01 / ILLUSION (4.05 - 12.09s) ============ */}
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
            opacity: sceneOpacity(t, 4.05, 12.13),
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
            Di awal semuanya terasa baik-baik aja
          </p>

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 150,
              lineHeight: 0.88,
              color: CREAM,
              ...fadeSlide(frame, fps, 4.25, 34),
            }}
          >
            Tahun 01
          </div>

          {/* Animated Raw-Ink Zine SVG: two intertwined rings + warm spark */}
          <svg
            width="420"
            height="196"
            viewBox="0 0 420 196"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginTop: 4, ...fadeSlide(frame, fps, 4.75, 18) }}
          >
            {/* Surface hairline */}
            <line x1="54" y1="168" x2="366" y2="168" stroke="#F4F1EA" strokeWidth="3.5" strokeLinecap="round" opacity="0.5" />
            {/* Left wedding ring */}
            <circle cx="176" cy="116" r="48" stroke="#F4F1EA" strokeWidth="5.5" />
            <circle cx="176" cy="116" r="39" stroke="#F4F1EA" strokeWidth="2" opacity="0.45" />
            {/* Right wedding ring overlapping */}
            <circle cx="244" cy="116" r="48" stroke="#F4F1EA" strokeWidth="5.5" />
            <circle cx="244" cy="116" r="39" stroke="#F4F1EA" strokeWidth="2" opacity="0.45" />
            {/* Warm Cream highlight arc on overlap */}
            <path d="M204 82 C210 98, 210 134, 204 150" stroke={CREAM} strokeWidth="4.5" strokeLinecap="round" />
            {/* Breathing Warm Cream spark */}
            <g transform={`translate(210, 40) scale(${sparkScale})`}>
              <line x1="0" y1="-22" x2="0" y2="22" stroke={CREAM} strokeWidth="4" strokeLinecap="round" />
              <line x1="-18" y1="0" x2="18" y2="0" stroke={CREAM} strokeWidth="4" strokeLinecap="round" />
              <line x1="-11" y1="-11" x2="11" y2="11" stroke={CREAM} strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
              <line x1="11" y1="-11" x2="-11" y2="11" stroke={CREAM} strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
            </g>
          </svg>

          <div
            style={{
              width: '100%',
              maxWidth: 740,
              borderTop: '1.5px solid rgba(254, 240, 138, 0.28)',
              borderBottom: '1.5px solid rgba(254, 240, 138, 0.28)',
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
                ...fadeSlide(frame, fps, 5.4, 18),
              }}
            >
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 44, color: CREAM }}>01</span>
              <span style={{ fontSize: 32, fontWeight: 700, color: '#ffffff' }}>Semuanya ketutup rasa cinta</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '88px 1fr',
                alignItems: 'baseline',
                padding: '18px 8px',
                borderBottom: '1px solid rgba(247, 247, 244, 0.12)',
                ...fadeSlide(frame, fps, 7.55, 18),
              }}
            >
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 44, color: CREAM }}>02</span>
              <span style={{ fontSize: 32, fontWeight: 700, color: '#ffffff' }}>Masalah kecil dianggap wajar</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '88px 1fr',
                alignItems: 'baseline',
                padding: '18px 8px',
                ...fadeSlide(frame, fps, 9.55, 18),
              }}
            >
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 44, color: CREAM }}>03</span>
              <span style={{ fontSize: 32, fontWeight: 700, color: '#ffffff' }}>Yakin dia bakal berubah sendiri</span>
            </div>
          </div>
        </div>
      )}

      {/* ============ SCENE 3: TAHUN 05 / EMOTIONAL DRIFT (12.09 - 22.74s) ============ */}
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
            opacity: sceneOpacity(t, 12.09, 22.78),
          }}
        >
          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 46,
              color: 'rgba(254, 240, 138, 0.34)',
              ...fadeSlide(frame, fps, 12.16, 12),
            }}
          >
            Tahun 01
          </div>

          <div
            style={{
              width: 2,
              height: interpolate(t, [12.18, 12.78], [0, 56], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              background: 'linear-gradient(180deg, rgba(254,240,138,0.35), rgba(253,164,175,0.88))',
            }}
          />

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 156,
              lineHeight: 0.88,
              color: ROSE,
              ...fadeSlide(frame, fps, 12.5, 32),
            }}
          >
            Tahun 05
          </div>

          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 36,
              fontWeight: 700,
              color: '#ffffff',
              ...fadeSlide(frame, fps, 13.7, 20),
            }}
          >
            Sepi di rumah sendiri
          </div>

          {/* Animated Raw-Ink Zine SVG: two chairs drifting apart across a long table */}
          <svg
            width="460"
            height="210"
            viewBox="0 0 460 210"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginTop: 6, ...fadeSlide(frame, fps, 14.3, 18) }}
          >
            {/* Floor line */}
            <line x1="28" y1="184" x2="432" y2="184" stroke="#F4F1EA" strokeWidth="3.5" strokeLinecap="round" opacity="0.45" />
            {/* Long minimalist dining table */}
            <line x1="126" y1="126" x2="334" y2="126" stroke="#F4F1EA" strokeWidth="5" strokeLinecap="round" />
            <line x1="146" y1="126" x2="146" y2="184" stroke="#F4F1EA" strokeWidth="4" strokeLinecap="round" />
            <line x1="314" y1="126" x2="314" y2="184" stroke="#F4F1EA" strokeWidth="4" strokeLinecap="round" />

            {/* Left chair drifting left */}
            <g transform={`translate(${-drift}, 0)`}>
              <line x1="86" y1="76" x2="86" y2="184" stroke="#F4F1EA" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="86" y1="142" x2="128" y2="142" stroke="#F4F1EA" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="124" y1="142" x2="124" y2="184" stroke="#F4F1EA" strokeWidth="4.5" strokeLinecap="round" />
            </g>

            {/* Right chair drifting right */}
            <g transform={`translate(${drift}, 0)`}>
              <line x1="374" y1="76" x2="374" y2="184" stroke="#F4F1EA" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="332" y1="142" x2="374" y2="142" stroke="#F4F1EA" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="336" y1="142" x2="336" y2="184" stroke="#F4F1EA" strokeWidth="4.5" strokeLinecap="round" />
            </g>

            {/* Growing Soft Rose vertical silent wall between them */}
            <line
              x1="230"
              y1={174 - dividerHeight}
              x2="230"
              y2="174"
              stroke={ROSE}
              strokeWidth="3.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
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
            <span style={fadeSlide(frame, fps, 17.25, 16)}>Sebatas tagihan</span>
            <span style={{ opacity: t >= 18.6 ? 0.4 : 0 }}>·</span>
            <span style={fadeSlide(frame, fps, 18.6, 16)}>Urusan rumah</span>
          </div>

          <p
            style={{
              fontFamily: "'Fraunces', serif",
              fontStyle: 'italic',
              fontSize: 38,
              fontWeight: 500,
              color: ROSE,
              marginTop: 6,
              maxWidth: 760,
              lineHeight: 1.24,
              ...fadeSlide(frame, fps, 19.9, 20),
            }}
          >
            “Pulang nggak lagi terasa kayak tempat istirahat.”
          </p>
        </div>
      )}

      {/* ============ SCENE 4: SUNK COST / YANG BIKIN BERAT (22.74 - 31.98s) ============ */}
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
            gap: 28,
            opacity: sceneOpacity(t, 22.74, 32.02),
          }}
        >
          <div style={fadeSlide(frame, fps, 22.85, 24)}>
            <div
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 54,
                fontWeight: 600,
                lineHeight: 1.14,
                color: '#ffffff',
              }}
            >
              Yang bikin berat bukan cuma
            </div>
            <div
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: 'italic',
                fontSize: 82,
                color: 'rgba(247, 247, 244, 0.44)',
                textDecoration: 'line-through',
                textDecorationColor: ROSE,
                textDecorationThickness: '3px',
                lineHeight: 1.06,
                marginTop: 6,
              }}
            >
              soal perasaan.
            </div>
          </div>

          <div
            style={{
              width: '100%',
              maxWidth: 760,
              borderTop: '1.5px solid rgba(253, 164, 175, 0.34)',
              borderBottom: '1.5px solid rgba(253, 164, 175, 0.34)',
              textAlign: 'left',
              marginTop: 10,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '92px 1fr',
                alignItems: 'baseline',
                padding: '24px 8px',
                borderBottom: '1px solid rgba(247, 247, 244, 0.14)',
                ...fadeSlide(frame, fps, 26.15, 20),
              }}
            >
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 52, color: ROSE }}>01</span>
              <span style={{ fontSize: 34, fontWeight: 700, color: '#ffffff' }}>Waktu yang sudah kebuang</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '92px 1fr',
                alignItems: 'baseline',
                padding: '24px 8px',
                borderBottom: '1px solid rgba(247, 247, 244, 0.14)',
                ...fadeSlide(frame, fps, 27.75, 20),
              }}
            >
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 52, color: ROSE }}>02</span>
              <span style={{ fontSize: 34, fontWeight: 700, color: '#ffffff' }}>Keluarga yang terlanjur menyatu</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '92px 1fr',
                alignItems: 'baseline',
                padding: '24px 8px',
                ...fadeSlide(frame, fps, 29.7, 20),
              }}
            >
              <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontSize: 52, color: ROSE }}>03</span>
              <span style={{ fontSize: 34, fontWeight: 700, color: '#ffffff' }}>Takut dicap gagal orang sekitar</span>
            </div>
          </div>
        </div>
      )}

      {/* ============ SCENE 5: CLOSING & HYBRID ILLUSTRATION (31.98 - END) ============ */}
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
            opacity: sceneOpacity(t, 31.98, voData.durationSec + 1.0),
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 33,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.68)',
              ...fadeSlide(frame, fps, 32.1, 18),
            }}
          >
            Bayarannya bukan cuma uang.
          </p>

          <div
            style={{
              width: closingLineW,
              height: 2,
              background: 'rgba(254, 240, 138, 0.55)',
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
              ...fadeSlide(frame, fps, 35.55, 26),
            }}
          >
            Tapi ketenangan hidup lo{' '}
            <em style={{ fontStyle: 'italic', color: CREAM }}>setiap hari.</em>
          </h2>

          <SceneIllustration
            src={staticFile('episodes/bagaimana-jika-salah-pilih-pasangan/scene-05.jpg')}
            startSec={34.5}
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
              ...fadeSlide(frame, fps, 38.9, 16),
            }}
          >
            Bertahan demi komitmen, atau berani mulai ulang dari nol?
          </p>
        </div>
      )}
    </WhatIfShell>
  );
};
