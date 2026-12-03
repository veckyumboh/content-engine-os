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
import voData from './bagaimana-jika-kaya-raya-tiba-tiba.timings.json';

export const EPISODE_FPS = 30;
export const EPISODE_DURATION_FRAMES = Math.ceil((voData.durationSec + 0.9) * EPISODE_FPS);

const LIME = '#d9f99d';
const CORAL = '#fca5a5';

const words: WordTiming[] = voData.words;

function fadeSlide(frame: number, fps: number, startSec: number, distance = 26) {
  const startFrame = Math.round(startSec * fps);
  const progress = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 18, stiffness: 115, mass: 0.9 },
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

export const BagaimanaJikaKayaRayaTibaTiba: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Accent shifts to Soft Coral during the twist & reality check (16.05s - 39.15s)
  const activeAccent = t >= 16.05 && t < 39.15 ? CORAL : LIME;

  // Scene boundaries aligned precisely to vo-timings.json pauses
  // Scene 1: 0.00 - 5.10s (Hook: saldo tiba-tiba 100 M)
  const inS1 = t < 5.2;
  // Scene 2: 5.05 - 16.10s (Minggu Pertama: euforia & bebas finansial)
  const inS2 = t >= 4.95 && t < 16.2;
  // Scene 3: 16.05 - 29.90s (Bulan Keenam: proposal, ekspektasi, curiga)
  const inS3 = t >= 15.95 && t < 30.0;
  // Scene 4: 29.85 - 39.20s (Realita: bangkrut dalam 5 tahun)
  const inS4 = t >= 29.75 && t < 39.3;
  // Scene 5: 39.15 - end (Closing refleksi & CTA)
  const inS5 = t >= 39.05;

  // Hook animated balance counter: 0 -> 100 M around 3.2s - 4.35s
  const billionVal = Math.round(
    interpolate(t, [3.1, 4.3], [0, 100], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Scene 3: outer nodes crowding inward as people come with proposals/expectations
  const crowdIn = interpolate(t, [19.9, 25.4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Closing hairline draw
  const closingLineW = interpolate(t, [41.7, 42.6], [0, 220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <WhatIfShell handle="@whatif.media21" accentColor={activeAccent} words={words}>
      <Audio src={staticFile('episodes/bagaimana-jika-kaya-raya-tiba-tiba/vo.mp3')} />

      {/* ============ SCENE 1: HOOK (0.00 - 5.10s) ============ */}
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
            opacity: sceneOpacity(t, 0, 5.15),
          }}
        >
          <p
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 60,
              color: 'rgba(247, 247, 244, 0.72)',
              marginBottom: 14,
              ...fadeSlide(frame, fps, 0.08, 22),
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
              ...fadeSlide(frame, fps, 1.0, 28),
            }}
          >
            besok pagi saldo lo
            <br />
            tiba-tiba jadi
          </h1>

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 162,
              lineHeight: 0.94,
              color: LIME,
              marginTop: 18,
              ...fadeSlide(frame, fps, 3.05, 34),
            }}
          >
            Rp {billionVal} M?
          </div>

          <div
            style={{
              width: interpolate(t, [3.3, 4.1], [0, 200], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              height: 2,
              background: 'rgba(217, 249, 157, 0.55)',
              marginTop: 32,
              marginBottom: 12,
            }}
          />

          <div style={{ marginTop: 8, ...fadeSlide(frame, fps, 1.9, 24) }}>
            <ZineKid mood="shocked" accentColor={LIME} symbol="?" scale={0.56} />
          </div>
        </div>
      )}

      {/* ============ SCENE 2: MINGGU PERTAMA (5.05 - 16.10s) ============ */}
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
            gap: 26,
            opacity: sceneOpacity(t, 5.05, 16.15),
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 34,
              fontWeight: 500,
              letterSpacing: '0.02em',
              color: 'rgba(247, 247, 244, 0.62)',
              ...fadeSlide(frame, fps, 5.25, 20),
            }}
          >
            Fase euforia
          </p>

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 166,
              lineHeight: 0.9,
              color: LIME,
              ...fadeSlide(frame, fps, 5.4, 34),
            }}
          >
            Minggu 01
          </div>

          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 38,
              fontWeight: 700,
              color: '#ffffff',
              marginTop: 4,
              ...fadeSlide(frame, fps, 6.5, 22),
            }}
          >
            Rasanya kayak mimpi
          </div>

          {/* Open hairline ledger of euphoria beats */}
          <div
            style={{
              width: '100%',
              maxWidth: 740,
              borderTop: '1.5px solid rgba(217, 249, 157, 0.28)',
              borderBottom: '1.5px solid rgba(217, 249, 157, 0.28)',
              marginTop: 20,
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
                ...fadeSlide(frame, fps, 8.75, 18),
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
                Semua cicilan lunas seketika
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '100px 1fr',
                alignItems: 'baseline',
                padding: '24px 8px',
                borderBottom: '1px solid rgba(247, 247, 244, 0.12)',
                ...fadeSlide(frame, fps, 11.65, 18),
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
                Bisa resign hari itu juga
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '100px 1fr',
                alignItems: 'baseline',
                padding: '24px 8px',
                ...fadeSlide(frame, fps, 13.45, 18),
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
                Pesan makan tanpa lihat harga
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ============ SCENE 3: BULAN KEENAM / TWIST (16.05 - 29.90s) ============ */}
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
            opacity: sceneOpacity(t, 16.05, 29.95),
          }}
        >
          {/* Dimmed memory of Minggu 01 connected by hairline */}
          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 50,
              color: 'rgba(217, 249, 157, 0.34)',
              ...fadeSlide(frame, fps, 16.15, 12),
            }}
          >
            Minggu 01
          </div>

          <div
            style={{
              width: 2,
              height: interpolate(t, [16.2, 16.9], [0, 64], {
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
              fontSize: 168,
              lineHeight: 0.88,
              color: CORAL,
              ...fadeSlide(frame, fps, 16.75, 32),
            }}
          >
            Bulan 06
          </div>

          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 38,
              fontWeight: 700,
              color: '#ffffff',
              marginTop: 4,
              ...fadeSlide(frame, fps, 17.85, 20),
            }}
          >
            Situasinya mulai berubah
          </div>

          {/* Minimalist SVG: outer circles crowding in toward center "lo" */}
          <svg
            width="440"
            height="150"
            viewBox="0 0 440 150"
            style={{
              marginTop: 10,
              opacity: interpolate(t, [19.8, 20.4], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <circle cx="220" cy="75" r="11" fill={CORAL} />
            <circle
              cx="220"
              cy="75"
              r={26 + crowdIn * 6}
              fill="none"
              stroke="rgba(252,165,165,0.36)"
              strokeWidth="1.5"
            />
            {[
              { x0: 66, y0: 36, dx: 96, dy: 22 },
              { x0: 374, y0: 38, dx: -96, dy: 20 },
              { x0: 78, y0: 118, dx: 88, dy: -22 },
              { x0: 362, y0: 116, dx: -88, dy: -20 },
              { x0: 220, y0: 14, dx: 0, dy: 28 },
            ].map((n, i) => {
              const cx = n.x0 + n.dx * crowdIn;
              const cy = n.y0 + n.dy * crowdIn;
              return (
                <g key={i}>
                  <line
                    x1={cx}
                    y1={cy}
                    x2={220}
                    y2={75}
                    stroke={`rgba(252,165,165,${(0.2 + crowdIn * 0.45).toFixed(2)})`}
                    strokeWidth="1.5"
                    strokeDasharray="4 5"
                  />
                  <circle cx={cx} cy={cy} r="7.5" fill="rgba(247,247,244,0.82)" />
                </g>
              );
            })}
          </svg>

          {/* Two crisp tension cues */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 24,
              fontSize: 30,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.86)',
              marginTop: 4,
            }}
          >
            <span style={fadeSlide(frame, fps, 20.05, 16)}>Proposal teman lama</span>
            <span style={{ opacity: t >= 22.85 ? 0.4 : 0 }}>·</span>
            <span style={fadeSlide(frame, fps, 22.85, 16)}>Ekspektasi keluarga</span>
          </div>

          <p
            style={{
              fontFamily: "'Fraunces', serif",
              fontStyle: 'italic',
              fontSize: 44,
              fontWeight: 500,
              color: CORAL,
              marginTop: 14,
              maxWidth: 740,
              lineHeight: 1.24,
              ...fadeSlide(frame, fps, 26.8, 22),
            }}
          >
            “Siapa yang benar-benar tulus?”
          </p>
        </div>
      )}

      {/* ============ SCENE 4: REALITA 5 TAHUN (29.85 - 39.20s) ============ */}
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
            opacity: sceneOpacity(t, 29.85, 39.25),
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 32,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.65)',
              ...fadeSlide(frame, fps, 30.2, 18),
            }}
          >
            Banyak pemenang lotre bangkrut dalam
          </p>

          <div
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontSize: 196,
              lineHeight: 0.84,
              color: CORAL,
              ...fadeSlide(frame, fps, 32.3, 36),
            }}
          >
            5 Tahun
          </div>

          <div style={{ marginTop: 12, ...fadeSlide(frame, fps, 34.4, 24) }}>
            <div
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 52,
                fontWeight: 600,
                color: '#ffffff',
                lineHeight: 1.15,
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
              uangnya kurang.
            </div>
          </div>

          <div
            style={{
              width: interpolate(t, [35.9, 36.6], [0, 180], {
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
              fontSize: 36,
              fontWeight: 700,
              color: '#ffffff',
              maxWidth: 740,
              lineHeight: 1.35,
              ...fadeSlide(frame, fps, 36.15, 20),
            }}
          >
            Kebiasaan lama nggak siap menghadapi uang sebanyak itu.
          </p>
        </div>
      )}

      {/* ============ SCENE 5: CLOSING (39.15 - END) ============ */}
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
            opacity: sceneOpacity(t, 39.15, voData.durationSec + 1.2),
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 34,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.68)',
              ...fadeSlide(frame, fps, 39.45, 18),
            }}
          >
            Uang nggak bikin semua masalah hilang.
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
              ...fadeSlide(frame, fps, 42.0, 28),
            }}
          >
            Ia cuma memperbesar{' '}
            <em style={{ fontStyle: 'italic', color: LIME }}>siapa lo</em>
            <br />
            sebenarnya.
          </h2>

          <div style={{ marginTop: 4, ...fadeSlide(frame, fps, 44.5, 22) }}>
            <ZineKid mood="deadpan" accentColor={LIME} symbol="?" scale={0.54} />
          </div>

          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 28,
              fontWeight: 500,
              color: 'rgba(247, 247, 244, 0.52)',
              ...fadeSlide(frame, fps, 45.2, 16),
            }}
          >
            Kalau dapat 100 M besok, hal pertama apa yang bakal lo lakuin?
          </p>
        </div>
      )}
    </WhatIfShell>
  );
};
