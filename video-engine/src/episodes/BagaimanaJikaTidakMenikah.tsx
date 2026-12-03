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
import voData from './bagaimana-jika-tidak-menikah.timings.json';

export const EPISODE_FPS = 30;
export const EPISODE_DURATION_FRAMES = Math.ceil((voData.durationSec + 0.9) * EPISODE_FPS);

const LIME = '#d9f99d';
const CORAL = '#fca5a5';

const words: WordTiming[] = voData.words;

function fadeSlide(frame: number, fps: number, startSec: number, distance = 28) {
  const startFrame = Math.round(startSec * fps);
  const progress = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 18, stiffness: 110, mass: 0.9 },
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
  const fadeIn = interpolate(t, [start, start + 0.32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(t, [end - 0.3, end], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return Math.min(fadeIn, fadeOut);
}

export const BagaimanaJikaTidakMenikah: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Scene boundaries aligned precisely to vo-timings.json pauses
  const activeAccent = t >= 13.8 && t < 22.8 ? CORAL : LIME;

  // Scene 1: 0.00 - 3.55s (Hook)
  const inS1 = t < 3.65;
  // Scene 2: 3.55 - 13.95s (Fase 25-40)
  const inS2 = t >= 3.45 && t < 14.05;
  // Scene 3: 13.95 - 22.85s (Fase 50+)
  const inS3 = t >= 13.85 && t < 22.95;
  // Scene 4: 22.85 - 29.65s (Bukan pasti sepi -> 2 fondasi)
  const inS4 = t >= 22.75 && t < 29.75;
  // Scene 5: 29.65 - end (Closing)
  const inS5 = t >= 29.55;

  // Animated 0 -> 100% counter for Scene 2 ("seratus persen" starts at 11.61s)
  const pctVal = Math.round(
    interpolate(t, [11.45, 12.35], [0, 100], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Subtle drifting nodes for Scene 3 ("Teman dekat mulai sibuk" at 18.04s)
  const drift = interpolate(t, [17.8, 21.8], [0, 1], {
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
      <Audio src={staticFile('episodes/bagaimana-jika-tidak-menikah/vo.mp3')} />

      {/* ============ SCENE 1: HOOK ============ */}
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
            opacity: sceneOpacity(t, 0, 3.6),
          }}
        >
          <p
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 64,
              color: 'rgba(247, 247, 244, 0.72)',
              marginBottom: 18,
              ...fadeSlide(frame, fps, 0.05, 22),
            }}
          >
            Bagaimana jika
          </p>

          <h1
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 84,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              ...fadeSlide(frame, fps, 0.8, 30),
            }}
          >
            seumur hidup,
            <br />
            lo memilih
          </h1>

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 124,
              lineHeight: 1.02,
              color: LIME,
              marginTop: 14,
              ...fadeSlide(frame, fps, 2.05, 36),
            }}
          >
            tidak menikah?
          </div>

          <div
            style={{
              width: interpolate(t, [2.2, 2.9], [0, 180], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              height: 2,
              background: 'rgba(217, 249, 157, 0.55)',
              marginTop: 48,
            }}
          />
        </div>
      )}

      {/* ============ SCENE 2: FASE 25-40 (OTONOMI PENUH) ============ */}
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
            gap: 28,
            opacity: sceneOpacity(t, 3.5, 14.0),
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 34,
              fontWeight: 500,
              letterSpacing: '0.02em',
              color: 'rgba(247, 247, 244, 0.62)',
              ...fadeSlide(frame, fps, 3.65, 20),
            }}
          >
            Awalnya, rasanya lega banget.
          </p>

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 186,
              lineHeight: 0.88,
              color: LIME,
              marginTop: 12,
              ...fadeSlide(frame, fps, 6.8, 38),
            }}
          >
            25–40
          </div>

          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 36,
              fontWeight: 700,
              color: '#ffffff',
              marginTop: 6,
              ...fadeSlide(frame, fps, 7.2, 22),
            }}
          >
            Otonomi penuh atas hidup
          </div>

          {/* Three kinetic pillars appearing right on the spoken words */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 28,
              marginTop: 22,
              fontSize: 32,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.86)',
            }}
          >
            <span style={fadeSlide(frame, fps, 9.2, 18)}>Waktu</span>
            <span style={{ opacity: t >= 10.0 ? 0.35 : 0 }}>·</span>
            <span style={fadeSlide(frame, fps, 10.0, 18)}>Tabungan</span>
            <span style={{ opacity: t >= 11.1 ? 0.35 : 0 }}>·</span>
            <span style={fadeSlide(frame, fps, 11.1, 18)}>Karier</span>
          </div>

          {/* Minimal hairline + 100% counter */}
          <div
            style={{
              marginTop: 30,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
              ...fadeSlide(frame, fps, 11.45, 24),
            }}
          >
            <div style={{ width: 2, height: 48, background: 'rgba(217, 249, 157, 0.45)' }} />
            <div
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 72,
                fontWeight: 700,
                color: LIME,
                lineHeight: 1,
              }}
            >
              {pctVal}%
            </div>
            <div style={{ fontSize: 27, color: 'rgba(247, 247, 244, 0.62)' }}>
              ada di tangan lo sendiri
            </div>
          </div>
        </div>
      )}

      {/* ============ SCENE 3: FASE 50+ (RITME BERUBAH) ============ */}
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
            gap: 24,
            opacity: sceneOpacity(t, 13.9, 22.9),
          }}
        >
          {/* Dimmed memory of 25-40 connected by hairline */}
          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 54,
              color: 'rgba(217, 249, 157, 0.32)',
              ...fadeSlide(frame, fps, 13.95, 12),
            }}
          >
            25–40
          </div>
          <div
            style={{
              width: 2,
              height: interpolate(t, [14.0, 14.8], [0, 74], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              background: 'linear-gradient(180deg, rgba(217,249,157,0.35), rgba(252,165,165,0.85))',
            }}
          />

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 196,
              lineHeight: 0.86,
              color: CORAL,
              ...fadeSlide(frame, fps, 14.6, 36),
            }}
          >
            50+
          </div>

          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 38,
              fontWeight: 700,
              color: '#ffffff',
              marginTop: 4,
              ...fadeSlide(frame, fps, 15.9, 22),
            }}
          >
            Ritme mulai berubah
          </div>

          {/* Minimalist SVG drifting social circles (zero cheese, pure geometry) */}
          <svg
            width="420"
            height="140"
            viewBox="0 0 420 140"
            style={{ marginTop: 18, opacity: interpolate(t, [17.7, 18.3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}
          >
            {/* Center "you" node */}
            <circle cx="210" cy="70" r="10" fill={CORAL} />
            <circle cx="210" cy="70" r="24" fill="none" stroke="rgba(252,165,165,0.32)" strokeWidth="1.5" />
            {/* Friends drifting gently outward */}
            {[
              { x0: 158, y0: 54, dx: -76, dy: -22 },
              { x0: 262, y0: 52, dx: 78, dy: -18 },
              { x0: 164, y0: 88, dx: -68, dy: 24 },
              { x0: 256, y0: 90, dx: 72, dy: 22 },
            ].map((n, i) => {
              const cx = n.x0 + n.dx * drift;
              const cy = n.y0 + n.dy * drift;
              return (
                <g key={i}>
                  <line
                    x1={210}
                    y1={70}
                    x2={cx}
                    y2={cy}
                    stroke={`rgba(247,247,244,${(0.32 - drift * 0.2).toFixed(2)})`}
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                  />
                  <circle cx={cx} cy={cy} r="7" fill="rgba(247,247,244,0.68)" />
                </g>
              );
            })}
          </svg>

          <p
            style={{
              fontSize: 31,
              color: 'rgba(247, 247, 244, 0.72)',
              maxWidth: 680,
              lineHeight: 1.4,
              ...fadeSlide(frame, fps, 20.4, 20),
            }}
          >
            Support system nggak datang otomatis.
          </p>
        </div>
      )}

      {/* ============ SCENE 4: REFLEKSI (BUKAN PASTI SEPI -> 2 FONDASI) ============ */}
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
            gap: 44,
            opacity: sceneOpacity(t, 22.8, 29.7),
          }}
        >
          <div style={fadeSlide(frame, fps, 22.95, 26)}>
            <div
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 66,
                fontWeight: 600,
                lineHeight: 1.14,
                color: '#ffffff',
              }}
            >
              Bukan berarti
            </div>
            <div
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: 'italic',
                fontSize: 82,
                color: 'rgba(247, 247, 244, 0.42)',
                textDecoration: 'line-through',
                textDecorationColor: CORAL,
                textDecorationThickness: '3px',
                lineHeight: 1.05,
                marginTop: 4,
              }}
            >
              pasti kesepian.
            </div>
          </div>

          {/* Crisp open hairline ledger (zero rounded boxes) */}
          <div
            style={{
              width: '100%',
              maxWidth: 740,
              borderTop: '1.5px solid rgba(247, 247, 244, 0.26)',
              borderBottom: '1.5px solid rgba(247, 247, 244, 0.26)',
              marginTop: 12,
              textAlign: 'left',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '110px 1fr',
                alignItems: 'baseline',
                padding: '30px 8px',
                borderBottom: '1px solid rgba(247, 247, 244, 0.14)',
                ...fadeSlide(frame, fps, 26.5, 22),
              }}
            >
              <span
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: 'italic',
                  fontSize: 56,
                  color: LIME,
                }}
              >
                01
              </span>
              <span style={{ fontSize: 36, fontWeight: 700, color: '#ffffff' }}>
                Rawat lingkar teman dekat
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '110px 1fr',
                alignItems: 'baseline',
                padding: '30px 8px',
                ...fadeSlide(frame, fps, 27.6, 22),
              }}
            >
              <span
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: 'italic',
                  fontSize: 56,
                  color: LIME,
                }}
              >
                02
              </span>
              <span style={{ fontSize: 36, fontWeight: 700, color: '#ffffff' }}>
                Siapkan rencana hari tua sejak muda
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ============ SCENE 5: CLOSING ============ */}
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
            gap: 34,
            opacity: sceneOpacity(t, 29.6, voData.durationSec + 1.2),
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 36,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.68)',
              ...fadeSlide(frame, fps, 29.85, 20),
            }}
          >
            Setiap jalan ada harganya.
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
              fontSize: 78,
              fontWeight: 600,
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              maxWidth: 820,
              ...fadeSlide(frame, fps, 32.1, 30),
            }}
          >
            Pilih{' '}
            <em style={{ fontStyle: 'italic', color: LIME }}>versi hidup</em>
            <br />
            yang paling cocok buat lo.
          </h2>

          <p
            style={{
              marginTop: 28,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 28,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.45)',
              ...fadeSlide(frame, fps, 34.1, 16),
            }}
          >
            Menurut lo gimana? Tulis di komentar.
          </p>
        </div>
      )}
    </WhatIfShell>
  );
};
