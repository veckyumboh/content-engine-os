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
import voData from './bagaimana-jika-tidak-punya-teman.timings.json';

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

export const BagaimanaJikaTidakPunyaTeman: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Accent shifts to Soft Coral during the twist & health research (11.55s - 30.52s)
  const activeAccent = t >= 11.55 && t < 30.52 ? CORAL : LIME;

  const inS1 = t < 3.3;
  const inS2 = t >= 3.14 && t < 11.63;
  const inS3 = t >= 11.47 && t < 21.78;
  const inS4 = t >= 21.62 && t < 30.6;
  const inS5 = t >= 30.44;

  // Animated 0 -> 15 counter for Scene 4 ("lima belas batang" at 25.46s)
  const cigVal = Math.round(
    interpolate(t, [24.8, 25.95], [0, 15], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Pulsing echo rings for Scene 3 ("pikiran lo jadi terlalu berisik")
  const echoPulse = (Math.sin((frame / fps) * 3.0) + 1) * 0.5;

  // Closing hairline draw
  const closingLineW = interpolate(t, [32.9, 33.65], [0, 220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <WhatIfShell handle="@whatif" accentColor={activeAccent} words={words}>
      <Audio src={staticFile('episodes/bagaimana-jika-tidak-punya-teman/vo.mp3')} />

      {/* ============ SCENE 1: HOOK (0.00 - 3.22s) ============ */}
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
            opacity: sceneOpacity(t, 0, 3.26),
          }}
        >
          <p
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 60,
              color: 'rgba(247, 247, 244, 0.72)',
              marginBottom: 14,
              ...fadeSlide(frame, fps, 0.06, 22),
            }}
          >
            Bagaimana jika
          </p>

          <h1
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 78,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              ...fadeSlide(frame, fps, 0.7, 28),
            }}
          >
            seumur hidup,
            <br />
            lo punya
          </h1>

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 158,
              lineHeight: 0.94,
              color: LIME,
              marginTop: 14,
              ...fadeSlide(frame, fps, 1.8, 34),
            }}
          >
            0 Teman?
          </div>

          <div
            style={{
              width: interpolate(t, [1.95, 2.65], [0, 190], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              height: 2,
              background: 'rgba(217, 249, 157, 0.55)',
              marginTop: 30,
              marginBottom: 12,
            }}
          />

          <div style={{ marginTop: 6, ...fadeSlide(frame, fps, 1.05, 24) }}>
            <ZineKid mood="thinking" accentColor={LIME} symbol="?" scale={0.56} />
          </div>
        </div>
      )}

      {/* ============ SCENE 2: BULAN 01 (3.22 - 11.55s) ============ */}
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
            gap: 24,
            opacity: sceneOpacity(t, 3.22, 11.59),
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 34,
              fontWeight: 500,
              letterSpacing: '0.02em',
              color: 'rgba(247, 247, 244, 0.62)',
              ...fadeSlide(frame, fps, 3.3, 18),
            }}
          >
            Awalnya terasa tenang
          </p>

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 170,
              lineHeight: 0.9,
              color: LIME,
              ...fadeSlide(frame, fps, 3.4, 34),
            }}
          >
            Bulan 01
          </div>

          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 38,
              fontWeight: 700,
              color: '#ffffff',
              ...fadeSlide(frame, fps, 4.55, 22),
            }}
          >
            Rasanya damai banget
          </div>

          <div
            style={{
              width: '100%',
              maxWidth: 740,
              borderTop: '1.5px solid rgba(217, 249, 157, 0.28)',
              borderBottom: '1.5px solid rgba(217, 249, 157, 0.28)',
              marginTop: 18,
              textAlign: 'left',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '100px 1fr',
                alignItems: 'baseline',
                padding: '24px 8px',
                borderBottom: '1px solid rgba(247, 247, 244, 0.12)',
                ...fadeSlide(frame, fps, 6.25, 18),
              }}
            >
              <span
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: 'italic',
                  fontSize: 48,
                  color: LIME,
                }}
              >
                01
              </span>
              <span style={{ fontSize: 34, fontWeight: 700, color: '#ffffff' }}>
                Nol drama sosial
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '100px 1fr',
                alignItems: 'baseline',
                padding: '24px 8px',
                borderBottom: '1px solid rgba(247, 247, 244, 0.12)',
                ...fadeSlide(frame, fps, 7.52, 18),
              }}
            >
              <span
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: 'italic',
                  fontSize: 48,
                  color: LIME,
                }}
              >
                02
              </span>
              <span style={{ fontSize: 34, fontWeight: 700, color: '#ffffff' }}>
                Nggak ada ajakan terpaksa
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '100px 1fr',
                alignItems: 'baseline',
                padding: '24px 8px',
                ...fadeSlide(frame, fps, 9.5, 18),
              }}
            >
              <span
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: 'italic',
                  fontSize: 48,
                  color: LIME,
                }}
              >
                03
              </span>
              <span style={{ fontSize: 34, fontWeight: 700, color: '#ffffff' }}>
                Waktu utuh buat diri sendiri
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ============ SCENE 3: 1 TAHUN+ / TWIST (11.55 - 21.70s) ============ */}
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
            gap: 20,
            opacity: sceneOpacity(t, 11.55, 21.74),
          }}
        >
          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 50,
              color: 'rgba(217, 249, 157, 0.34)',
              ...fadeSlide(frame, fps, 11.6, 12),
            }}
          >
            Bulan 01
          </div>

          <div
            style={{
              width: 2,
              height: interpolate(t, [11.65, 12.3], [0, 64], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              background:
                'linear-gradient(180deg, rgba(217,249,157,0.35), rgba(252,165,165,0.88))',
            }}
          />

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 174,
              lineHeight: 0.88,
              color: CORAL,
              ...fadeSlide(frame, fps, 12.15, 32),
            }}
          >
            1 Tahun+
          </div>

          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 38,
              fontWeight: 700,
              color: '#ffffff',
              marginTop: 4,
              ...fadeSlide(frame, fps, 13.15, 20),
            }}
          >
            Otak mulai bereaksi aneh
          </div>

          {/* Minimalist SVG: solitary node with pulsing internal echo rings */}
          <svg
            width="380"
            height="160"
            viewBox="0 0 380 160"
            style={{
              marginTop: 10,
              opacity: interpolate(t, [15.0, 15.6], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <circle cx="190" cy="80" r="10" fill={CORAL} />
            <circle
              cx="190"
              cy="80"
              r={28 + echoPulse * 8}
              fill="none"
              stroke="rgba(252,165,165,0.55)"
              strokeWidth="1.5"
            />
            <circle
              cx="190"
              cy="80"
              r={52 + echoPulse * 12}
              fill="none"
              stroke="rgba(252,165,165,0.28)"
              strokeWidth="1.5"
              strokeDasharray="5 7"
            />
            <circle
              cx="190"
              cy="80"
              r={74 + echoPulse * 10}
              fill="none"
              stroke="rgba(247,247,244,0.14)"
              strokeWidth="1"
            />
          </svg>

          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 31,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.82)',
              ...fadeSlide(frame, fps, 16.75, 18),
            }}
          >
            Pikiran sendiri jadi terlalu berisik
          </p>

          <p
            style={{
              fontFamily: "'Fraunces', serif",
              fontStyle: 'italic',
              fontSize: 42,
              fontWeight: 500,
              color: CORAL,
              marginTop: 6,
              maxWidth: 740,
              lineHeight: 1.24,
              ...fadeSlide(frame, fps, 19.8, 22),
            }}
          >
            “Nggak ada tempat buat cerita.”
          </p>
        </div>
      )}

      {/* ============ SCENE 4: FAKTA RISET (21.70 - 30.52s) ============ */}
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
            opacity: sceneOpacity(t, 21.7, 30.56),
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 32,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.68)',
              ...fadeSlide(frame, fps, 21.85, 18),
            }}
          >
            Dampak kesepian kronis setara merokok
          </p>

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 186,
              lineHeight: 0.84,
              color: CORAL,
              ...fadeSlide(frame, fps, 24.7, 36),
            }}
          >
            {cigVal} Batang
          </div>

          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 30,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.62)',
              marginTop: -8,
              ...fadeSlide(frame, fps, 25.75, 16),
            }}
          >
            per hari
          </div>

          <div style={{ marginTop: 10, ...fadeSlide(frame, fps, 27.0, 22) }}>
            <div
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 50,
                fontWeight: 600,
                color: '#ffffff',
                lineHeight: 1.14,
              }}
            >
              Bukan karena
            </div>
            <div
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: 'italic',
                fontSize: 74,
                color: 'rgba(247, 247, 244, 0.42)',
                textDecoration: 'line-through',
                textDecorationColor: CORAL,
                textDecorationThickness: '3px',
                lineHeight: 1.06,
                marginTop: 4,
              }}
            >
              lo lemah.
            </div>
          </div>

          <div
            style={{
              width: interpolate(t, [28.2, 28.9], [0, 180], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              height: 2,
              background: 'rgba(252, 165, 165, 0.55)',
            }}
          />

          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 35,
              fontWeight: 700,
              color: '#ffffff',
              maxWidth: 740,
              lineHeight: 1.35,
              ...fadeSlide(frame, fps, 28.35, 20),
            }}
          >
            Manusia memang dirancang buat terhubung.
          </p>
        </div>
      )}

      {/* ============ SCENE 5: CLOSING (30.52 - END) ============ */}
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
            gap: 24,
            opacity: sceneOpacity(t, 30.52, voData.durationSec + 1.0),
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 34,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.68)',
              ...fadeSlide(frame, fps, 30.65, 18),
            }}
          >
            Lo nggak butuh 100 kenalan.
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
              fontSize: 74,
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              maxWidth: 820,
              ...fadeSlide(frame, fps, 33.25, 28),
            }}
          >
            Cukup{' '}
            <em style={{ fontStyle: 'italic', color: LIME }}>satu orang</em>
            <br />
            yang beneran dengerin.
          </h2>

          <div style={{ marginTop: 4, ...fadeSlide(frame, fps, 35.6, 22) }}>
            <ZineKid mood="deadpan" accentColor={LIME} symbol="?" scale={0.54} />
          </div>

          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 28,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.52)',
              ...fadeSlide(frame, fps, 36.65, 16),
            }}
          >
            Pilih banyak teman atau cukup satu yang dekat?
          </p>
        </div>
      )}
    </WhatIfShell>
  );
};
