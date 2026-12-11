import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export type StickmanVariant = 'bangpro' | 'bocil' | 'coach' | 'assassin';
export type StickmanMood = 'talk' | 'point' | 'hype' | 'salt' | 'idle';
export type StickmanPosition = 'top-center' | 'top-left' | 'corner';

export interface StickmanWordTiming {
  word: string;
  start: number;
  end: number;
}

export interface StickmanMoodCue {
  fromSec: number;
  mood: StickmanMood;
}

export interface GamerStickmanProps {
  /** Character preset: 'bangpro' | 'bocil' | 'coach' | 'assassin' */
  variant?: StickmanVariant;
  /** Default/static mood when moodTimeline is not provided */
  mood?: StickmanMood;
  /** Optional timed mood cues for automatic pose/expression shifts */
  moodTimeline?: StickmanMoodCue[];
  /** Word-level timings (from vo-timings.json) for automatic lip-sync */
  words?: StickmanWordTiming[];
  /** Fallback speaking flag when `words` is not provided */
  isSpeaking?: boolean;
  /** Optional custom accent override (defaults to each preset's signature color) */
  accentColor?: string;
  /** Visual scale multiplier (base size is 380x380px) */
  scale?: number;
  /** Flip character horizontally if needed */
  flipX?: boolean;
}

const DEFAULT_ACCENTS: Record<StickmanVariant, string> = {
  bangpro: '#38BDF8',
  bocil: '#FBBF24',
  coach: '#34D399',
  assassin: '#F97316',
};

/**
 * Deterministic vowel-driven viseme selector synced to word timings:
 * 0 = closed smile, 1 = small round (o/u), 2 = wide open (a), 3 = mid open (e/i)
 */
function getMouthViseme(
  sec: number,
  words: StickmanWordTiming[] | undefined,
  isSpeakingFallback: boolean,
  mood: StickmanMood,
): number {
  if (mood === 'idle') return 0;

  if (words && words.length > 0) {
    const active = words.find((w) => sec >= w.start - 0.02 && sec <= w.end + 0.04);
    if (!active) return 0;

    const clean = active.word.toLowerCase().replace(/[^a-z]/g, '');
    const dur = Math.max(0.08, active.end - active.start);
    const progress = Math.min(0.999, Math.max(0, (sec - active.start) / dur));

    // Step through syllables inside longer words so mouth feels natural
    const syllables = Math.max(1, Math.round(dur / 0.14));
    const slot = Math.floor(progress * syllables);
    const subProgress = (progress * syllables) % 1;

    // Brief dip near the very end of a syllable
    if (subProgress > 0.84) return 1;

    const vowels = clean.match(/[aiueo]/g);
    const vowel = vowels && vowels.length > 0 ? vowels[slot % vowels.length] : 'e';
    if (vowel === 'a') return 2;
    if (vowel === 'o' || vowel === 'u') return 1;
    return 3;
  }

  if (!isSpeakingFallback) return 0;
  const pattern = [1, 2, 3, 2, 1, 0, 2, 3, 1, 2, 0, 1, 3, 2];
  return pattern[Math.floor(sec * 8.5) % pattern.length];
}

function resolveMood(
  sec: number,
  fallback: StickmanMood,
  timeline?: StickmanMoodCue[],
): { mood: StickmanMood; changedAtSec: number } {
  if (!timeline || timeline.length === 0) {
    return { mood: fallback, changedAtSec: 0 };
  }
  let currentMood = fallback;
  let changedAtSec = 0;
  for (let i = 0; i < timeline.length; i++) {
    if (sec >= timeline[i].fromSec) {
      currentMood = timeline[i].mood;
      changedAtSec = timeline[i].fromSec;
    }
  }
  return { mood: currentMood, changedAtSec };
}

/**
 * Reusable 2D Animated Stickman Presenter for MLBB / Gaming Event Reels.
 * Includes 4 saved presets:
 * - 'bangpro'  : Neon Gamer Stickman (Headset + Mic)
 * - 'bocil'    : Comic Doodle Stickman (Backwards Cap + Hoodie)
 * - 'coach'    : Sharp Analyst Stickman (Glasses + Pointer)
 * - 'assassin' : Action Stickman (Flowing Scarf + Glowing Eyes)
 */
export const GamerStickman: React.FC<GamerStickmanProps> = ({
  variant = 'bangpro',
  mood: defaultMood = 'talk',
  moodTimeline,
  words,
  isSpeaking = true,
  accentColor,
  scale = 1,
  flipX = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const { mood, changedAtSec } = resolveMood(sec, defaultMood, moodTimeline);
  const mouthOpen = getMouthViseme(sec, words, isSpeaking, mood);
  const accent = accentColor ?? DEFAULT_ACCENTS[variant];

  // Quick snappy pop whenever mood switches
  const moodLocalFrame = Math.max(0, Math.round((sec - changedAtSec) * fps));
  const moodPop = spring({
    fps,
    frame: moodLocalFrame,
    config: { damping: 14, stiffness: 260, mass: 0.6 },
  });
  const popScale = interpolate(moodPop, [0, 1], [0.92, 1]);

  // Natural blink every ~3.4s
  const blinkCycle = sec % 3.4;
  const blink = blinkCycle > 3.24 && mood !== 'hype' && mood !== 'salt';

  // Alive cartoon motion
  const talkAmp =
    mood === 'talk' || mood === 'point'
      ? mouthOpen > 0
        ? 1
        : 0.25
      : mood === 'hype'
        ? 1.2
        : mood === 'idle'
          ? 0.15
          : 0.4;

  const bobY =
    mood === 'hype'
      ? Math.abs(Math.sin(sec * 7.5)) * -11
      : mood === 'salt'
        ? Math.sin(sec * 14) * 1.8
        : Math.sin(sec * 3.2) * 3.5 - (mouthOpen > 1 ? 2.5 : 0);

  const headTilt =
    mood === 'point'
      ? 7 + Math.sin(sec * 4) * 2
      : mood === 'hype'
        ? Math.sin(sec * 6) * 5
        : mood === 'salt'
          ? -8 + Math.sin(sec * 12) * 2
          : Math.sin(sec * 2.5) * 3.5;

  const armWave = Math.sin(sec * 7.5) * 10 * talkAmp;
  const scarfWave1 = Math.sin(sec * 5.2) * 11;
  const scarfWave2 = Math.cos(sec * 4.6) * 9;

  const renderStickLine = (
    d: string,
    fg = '#FFFFFF',
    fgWidth = 8.5,
    haloWidth = 17,
  ) => (
    <>
      <path
        d={d}
        stroke="#090B14"
        strokeWidth={haloWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d={d}
        stroke={fg}
        strokeWidth={fgWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  );

  const renderMouth = (cx: number, cy: number, color = '#0B0D14') => {
    if (mood === 'salt') {
      return (
        <path
          d={`M${cx - 14} ${cy + 5} L${cx - 7} ${cy - 1} L${cx} ${cy + 5} L${cx + 7} ${cy - 1} L${cx + 14} ${cy + 5}`}
          stroke={color}
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      );
    }
    if (mood === 'hype') {
      const ry = 10 + (mouthOpen % 2) * 3;
      return (
        <>
          <path
            d={`M${cx - 15} ${cy - 4} Q${cx} ${cy - 7} ${cx + 15} ${cy - 4} Q${cx + 13} ${cy + ry + 5} ${cx} ${cy + ry + 5} Q${cx - 13} ${cy + ry + 5} ${cx - 15} ${cy - 4} Z`}
            fill={color}
            stroke={color}
            strokeWidth={2.5}
          />
          <ellipse cx={cx} cy={cy + ry} rx={7} ry={3.5} fill="#FB7185" />
        </>
      );
    }
    if (mouthOpen === 0) {
      return (
        <path
          d={`M${cx - 11} ${cy + 1} Q${cx} ${cy + 7} ${cx + 11} ${cy}`}
          stroke={color}
          strokeWidth={4}
          strokeLinecap="round"
          fill="none"
        />
      );
    }
    if (mouthOpen === 1) {
      return <ellipse cx={cx} cy={cy + 2} rx={7} ry={5} fill={color} />;
    }
    if (mouthOpen === 2) {
      return (
        <>
          <path
            d={`M${cx - 13} ${cy - 2} Q${cx} ${cy - 4} ${cx + 13} ${cy - 2} Q${cx + 11} ${cy + 11} ${cx} ${cy + 11} Q${cx - 11} ${cy + 11} ${cx - 13} ${cy - 2} Z`}
            fill={color}
          />
          <ellipse cx={cx} cy={cy + 7.5} rx={5.5} ry={2.5} fill="#FB7185" />
        </>
      );
    }
    return <ellipse cx={cx} cy={cy + 2} rx={11} ry={6.5} fill={color} />;
  };

  const renderMoodFX = (fxColor: string) => {
    if (mood === 'hype') {
      const pop = Math.sin(sec * 8) * 4;
      return (
        <g transform={`translate(0, ${pop.toFixed(1)})`}>
          <path
            d="M52 54 L66 74 M42 84 L60 90 M228 54 L214 74 M238 84 L220 90"
            stroke={fxColor}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          <text
            x={204}
            y={54}
            fill="#FBBF24"
            stroke="#090B14"
            strokeWidth={4}
            paintOrder="stroke"
            fontSize={22}
            fontWeight={900}
            fontFamily="DM Sans, system-ui, sans-serif"
          >
            GG!
          </text>
          <path
            d="M58 118 L63 106 L68 118 L80 123 L68 128 L63 140 L58 128 L46 123 Z"
            fill="#FBBF24"
            stroke="#090B14"
            strokeWidth={2.5}
          />
        </g>
      );
    }
    if (mood === 'salt') {
      const pulse = 1 + Math.sin(sec * 12) * 0.1;
      return (
        <>
          <g transform={`translate(204, 62) scale(${pulse.toFixed(2)})`}>
            <path
              d="M-12 -4 Q-4 -4 -4 -12 M4 -12 Q4 -4 12 -4 M12 4 Q4 4 4 12 M-4 12 Q-4 4 -12 4"
              stroke="#EF4444"
              strokeWidth={4.5}
              strokeLinecap="round"
              fill="none"
            />
          </g>
          <path
            d="M62 84 Q54 96 62 104 Q70 96 62 84 Z"
            fill="#38BDF8"
            stroke="#090B14"
            strokeWidth={3}
          />
        </>
      );
    }
    if (mood === 'point') {
      const bounceArrow = Math.sin(sec * 7) * 5;
      return (
        <g transform={`translate(0, ${bounceArrow.toFixed(1)})`}>
          <path
            d="M196 226 L196 254 M186 244 L196 256 L206 244"
            stroke="#FBBF24"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>
      );
    }
    if (mouthOpen > 0) {
      return (
        <g opacity={0.85}>
          <path
            d="M214 108 Q224 118 214 128"
            stroke={fxColor}
            strokeWidth={3.5}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M225 100 Q239 118 225 136"
            stroke={fxColor}
            strokeWidth={3.5}
            strokeLinecap="round"
            fill="none"
            opacity={0.6}
          />
        </g>
      );
    }
    return null;
  };

  const renderCharacterBody = () => {
    // 1. BANG PRO — Neon Gamer Stickman (Headset + Mic)
    if (variant === 'bangpro') {
      const leftArm =
        mood === 'hype'
          ? 'M124 174 Q92 146 74 102'
          : mood === 'salt'
            ? 'M124 174 Q88 162 104 120'
            : mood === 'point'
              ? 'M124 174 Q96 196 104 226'
              : `M124 174 Q94 ${(188 + armWave * 0.5).toFixed(1)} 82 ${(162 - armWave).toFixed(1)}`;

      const rightArm =
        mood === 'hype'
          ? 'M156 174 Q188 146 206 102'
          : mood === 'salt'
            ? 'M156 174 Q194 186 198 152'
            : mood === 'point'
              ? 'M156 174 Q188 202 194 236'
              : `M156 174 Q190 ${(182 - armWave * 0.5).toFixed(1)} 204 ${(156 + armWave * 0.8).toFixed(1)}`;

      const eyeH = blink ? 1.5 : 7.5;
      const micGlow = mouthOpen > 0 ? accent : '#64748B';

      return (
        <>
          {renderMoodFX(accent)}
          <g transform={`translate(0, ${bobY.toFixed(1)})`}>
            <ellipse cx={140} cy={264} rx={52} ry={8} fill="#000000" opacity={0.38} />
            {renderStickLine('M132 232 L120 262')}
            {renderStickLine('M148 232 L162 262')}
            {renderStickLine(leftArm)}
            {renderStickLine(rightArm)}

            <path
              d="M122 162 C122 156, 158 156, 158 162 L163 230 C163 236, 117 236, 117 230 Z"
              fill="#1E293B"
              stroke="#090B14"
              strokeWidth={11}
              strokeLinejoin="round"
            />
            <path
              d="M122 162 C122 156, 158 156, 158 162 L163 230 C163 236, 117 236, 117 230 Z"
              fill="#1E293B"
              stroke="#FFFFFF"
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <path
              d="M132 166 L140 182 L148 166"
              stroke={accent}
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <line
              x1={140}
              y1={184}
              x2={140}
              y2={224}
              stroke={accent}
              strokeWidth={3}
              strokeLinecap="round"
              opacity={0.8}
            />

            <g transform={`rotate(${headTilt.toFixed(1)} 140 148)`}>
              <path
                d="M90 108 C88 54, 192 54, 190 108"
                stroke="#090B14"
                strokeWidth={16}
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M90 108 C88 54, 192 54, 190 108"
                stroke="#334155"
                strokeWidth={9}
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M108 69 Q140 57 172 69"
                stroke={accent}
                strokeWidth={3.5}
                strokeLinecap="round"
                fill="none"
              />

              <circle cx={140} cy={112} r={45} fill="#FFFFFF" stroke="#090B14" strokeWidth={10} />

              <rect x={82} y={96} width={16} height={34} rx={8} fill="#1E293B" stroke="#090B14" strokeWidth={5} />
              <rect x={86} y={103} width={6} height={20} rx={3} fill={accent} />
              <rect x={182} y={96} width={16} height={34} rx={8} fill="#1E293B" stroke="#090B14" strokeWidth={5} />
              <rect x={188} y={103} width={6} height={20} rx={3} fill={accent} />

              {mood === 'hype' ? (
                <>
                  <circle cx={124} cy={106} r={10} fill="#FFFFFF" stroke="#090B14" strokeWidth={4} />
                  <circle cx={124} cy={106} r={4.5} fill="#090B14" />
                  <circle cx={126} cy={103} r={2} fill="#FFFFFF" />
                  <circle cx={156} cy={106} r={10} fill="#FFFFFF" stroke="#090B14" strokeWidth={4} />
                  <circle cx={156} cy={106} r={4.5} fill="#090B14" />
                  <circle cx={158} cy={103} r={2} fill="#FFFFFF" />
                </>
              ) : mood === 'salt' ? (
                <>
                  <line x1={114} y1={95} x2={133} y2={103} stroke="#090B14" strokeWidth={5} strokeLinecap="round" />
                  <line x1={166} y1={95} x2={147} y2={103} stroke="#090B14" strokeWidth={5} strokeLinecap="round" />
                  <circle cx={124} cy={109} r={5} fill="#090B14" />
                  <circle cx={156} cy={109} r={5} fill="#090B14" />
                </>
              ) : (
                <>
                  <path d="M114 93 Q124 88 133 93" stroke="#090B14" strokeWidth={3.5} strokeLinecap="round" fill="none" />
                  <path d="M147 93 Q156 88 166 93" stroke="#090B14" strokeWidth={3.5} strokeLinecap="round" fill="none" />
                  <ellipse cx={124} cy={107} rx={5.5} ry={eyeH} fill="#090B14" />
                  <ellipse cx={156} cy={107} rx={5.5} ry={eyeH} fill="#090B14" />
                </>
              )}

              {renderMouth(140, 129)}

              <path d="M90 124 Q102 142 126 138" stroke="#090B14" strokeWidth={5.5} strokeLinecap="round" fill="none" />
              <ellipse cx={127} cy={138} rx={6.5} ry={4.5} fill="#0F172A" stroke="#090B14" strokeWidth={2.5} />
              <circle cx={129} cy={138} r={2.2} fill={micGlow} />
            </g>
          </g>
        </>
      );
    }

    // 2. BOCIL MABAR — Comic Doodle Stickman (Backwards Cap + Hoodie)
    if (variant === 'bocil') {
      const leftArm =
        mood === 'hype'
          ? 'M112 182 Q78 152 68 98'
          : mood === 'salt'
            ? 'M112 182 Q82 146 112 118'
            : mood === 'point'
              ? 'M112 182 Q86 204 94 232'
              : `M112 182 Q82 ${(198 + armWave * 0.6).toFixed(1)} 76 ${(164 - armWave).toFixed(1)}`;

      const rightArm =
        mood === 'hype'
          ? 'M168 182 Q202 152 212 98'
          : mood === 'salt'
            ? 'M168 182 Q206 168 202 132'
            : mood === 'point'
              ? 'M168 182 Q196 208 198 240'
              : `M168 182 Q198 ${(192 - armWave * 0.6).toFixed(1)} 210 ${(160 + armWave).toFixed(1)}`;

      const eyeH = blink ? 1.5 : 10;

      return (
        <>
          {renderMoodFX(accent)}
          <g transform={`translate(0, ${bobY.toFixed(1)})`}>
            <ellipse cx={140} cy={264} rx={58} ry={8} fill="#000000" opacity={0.38} />
            {renderStickLine('M126 234 L118 262', '#FFFBF0', 8, 16)}
            {renderStickLine('M154 234 L164 262', '#FFFBF0', 8, 16)}
            {renderStickLine(leftArm, '#FFFBF0', 8, 16)}
            {renderStickLine(rightArm, '#FFFBF0', 8, 16)}

            <path
              d="M108 172 C106 158, 174 158, 172 172 L178 232 C178 240, 102 240, 102 232 Z"
              fill="#FFFBF0"
              stroke="#090B14"
              strokeWidth={10}
              strokeLinejoin="round"
            />
            <path d="M126 164 Q140 176 154 164" stroke="#090B14" strokeWidth={4.5} fill="none" strokeLinecap="round" />
            <path d="M132 170 L130 194 M148 170 L150 192" stroke={accent} strokeWidth={4} strokeLinecap="round" />
            <path
              d="M118 214 Q140 206 162 214 L158 232 L122 232 Z"
              fill="#F1EADF"
              stroke="#090B14"
              strokeWidth={3.5}
              strokeLinejoin="round"
            />

            <g transform={`rotate(${headTilt.toFixed(1)} 140 152)`}>
              <ellipse cx={140} cy={116} rx={48} ry={45} fill="#FFFBF0" stroke="#090B14" strokeWidth={9.5} />

              <path
                d="M92 104 C92 64, 186 64, 186 102 Z"
                fill={accent}
                stroke="#090B14"
                strokeWidth={6}
                strokeLinejoin="round"
              />
              <path
                d="M174 96 L214 94 C220 94, 220 105, 212 106 L176 106 Z"
                fill="#D97706"
                stroke="#090B14"
                strokeWidth={5.5}
                strokeLinejoin="round"
              />
              <circle cx={139} cy={69} r={5} fill="#090B14" />

              <ellipse cx={106} cy={126} rx={7} ry={4} fill="#FB7185" opacity={0.5} />
              <ellipse cx={174} cy={126} rx={7} ry={4} fill="#FB7185" opacity={0.5} />

              {mood === 'hype' ? (
                <>
                  <circle cx={122} cy={115} r={13} fill="#FFFFFF" stroke="#090B14" strokeWidth={4.5} />
                  <path d="M122 108 L124.5 113.5 L130 115 L124.5 116.5 L122 122 L119.5 116.5 L114 115 L119.5 113.5 Z" fill="#F59E0B" />
                  <circle cx={158} cy={115} r={13} fill="#FFFFFF" stroke="#090B14" strokeWidth={4.5} />
                  <path d="M158 108 L160.5 113.5 L166 115 L160.5 116.5 L158 122 L155.5 116.5 L150 115 L155.5 113.5 Z" fill="#F59E0B" />
                </>
              ) : mood === 'salt' ? (
                <>
                  <path d="M108 106 L134 114" stroke="#090B14" strokeWidth={5.5} strokeLinecap="round" />
                  <path d="M172 106 L146 114" stroke="#090B14" strokeWidth={5.5} strokeLinecap="round" />
                  <circle cx={122} cy={120} r={5.5} fill="#090B14" />
                  <circle cx={158} cy={120} r={5.5} fill="#090B14" />
                </>
              ) : (
                <>
                  <ellipse cx={122} cy={115} rx={9} ry={eyeH} fill="#FFFFFF" stroke="#090B14" strokeWidth={4} />
                  {!blink && <circle cx={124} cy={116} r={4.2} fill="#090B14" />}
                  <ellipse cx={158} cy={115} rx={9} ry={eyeH} fill="#FFFFFF" stroke="#090B14" strokeWidth={4} />
                  {!blink && <circle cx={160} cy={116} r={4.2} fill="#090B14" />}
                </>
              )}

              {renderMouth(140, 138)}
            </g>
          </g>
        </>
      );
    }

    // 3. COACH STICK — Sharp Analyst Stickman (Glasses + Pointer)
    if (variant === 'coach') {
      const leftArm =
        mood === 'hype'
          ? 'M126 172 Q94 148 80 102'
          : mood === 'salt'
            ? 'M126 172 Q94 188 104 214'
            : 'M126 172 Q98 196 116 218';

      const rightArm =
        mood === 'hype'
          ? 'M154 172 Q188 144 202 104'
          : mood === 'salt'
            ? 'M154 172 Q186 154 174 118'
            : mood === 'point'
              ? 'M154 172 Q184 198 192 224'
              : `M154 172 Q188 ${(178 - armWave * 0.5).toFixed(1)} 198 ${(150 + armWave * 0.7).toFixed(1)}`;

      const glintOpacity = Math.sin(sec * 2.2) > 0.65 || mood === 'hype' ? 0.95 : 0.28;

      return (
        <>
          {renderMoodFX(accent)}
          <g transform={`translate(0, ${bobY.toFixed(1)})`}>
            <ellipse cx={140} cy={264} rx={48} ry={8} fill="#000000" opacity={0.38} />
            {renderStickLine('M133 230 L124 262', '#F8FAFC', 8, 16)}
            {renderStickLine('M147 230 L158 262', '#F8FAFC', 8, 16)}
            {renderStickLine(leftArm, '#F8FAFC', 8, 16)}
            {renderStickLine(rightArm, '#F8FAFC', 8, 16)}

            {mood === 'point' && (
              <>
                <line x1={190} y1={222} x2={218} y2={256} stroke={accent} strokeWidth={5.5} strokeLinecap="round" />
                <circle cx={219} cy={257} r={6} fill="#FBBF24" stroke="#090B14" strokeWidth={2.5} />
              </>
            )}
            {mood === 'talk' && (
              <>
                <line
                  x1={198}
                  y1={150 + armWave * 0.7}
                  x2={234}
                  y2={118 + armWave * 1.1}
                  stroke={accent}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
                <circle
                  cx={235}
                  cy={117 + armWave * 1.1}
                  r={5}
                  fill="#FBBF24"
                  stroke="#090B14"
                  strokeWidth={2}
                />
              </>
            )}

            {renderStickLine('M140 156 L140 230', '#F8FAFC', 12, 22)}
            <path
              d="M118 166 Q140 154 162 166 L154 228 L126 228 Z"
              fill="#0F172A"
              stroke="#090B14"
              strokeWidth={9}
              strokeLinejoin="round"
            />
            <path
              d="M118 166 Q140 154 162 166 L154 228 L126 228 Z"
              fill="#0F172A"
              stroke="#F8FAFC"
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <path d="M135 162 L145 162 L143 204 L140 212 L137 204 Z" fill={accent} />

            <g transform={`rotate(${headTilt.toFixed(1)} 140 148)`}>
              <circle cx={140} cy={110} r={44} fill="#F8FAFC" stroke="#090B14" strokeWidth={9.5} />
              <path d="M126 67 Q138 52 152 66" stroke="#090B14" strokeWidth={6.5} strokeLinecap="round" fill="none" />
              <path d="M142 66 Q155 56 164 69" stroke="#090B14" strokeWidth={5.5} strokeLinecap="round" fill="none" />

              <rect x={103} y={96} width={32} height={22} rx={5} fill="#0F172A" fillOpacity={0.12} stroke="#090B14" strokeWidth={5} />
              <rect x={145} y={96} width={32} height={22} rx={5} fill="#0F172A" fillOpacity={0.12} stroke="#090B14" strokeWidth={5} />
              <line x1={135} y1={106} x2={145} y2={106} stroke="#090B14" strokeWidth={5} />

              <g opacity={glintOpacity}>
                <line x1={109} y1={113} x2={118} y2={100} stroke={accent} strokeWidth={3.5} strokeLinecap="round" />
                <line x1={151} y1={113} x2={160} y2={100} stroke={accent} strokeWidth={3.5} strokeLinecap="round" />
              </g>

              {mood === 'hype' ? (
                <>
                  <circle cx={119} cy={107} r={5} fill="#090B14" />
                  <circle cx={161} cy={107} r={5} fill="#090B14" />
                </>
              ) : mood === 'salt' ? (
                <>
                  <line x1={107} y1={90} x2={132} y2={95} stroke="#090B14" strokeWidth={4.5} strokeLinecap="round" />
                  <line x1={173} y1={90} x2={148} y2={95} stroke="#090B14" strokeWidth={4.5} strokeLinecap="round" />
                  <circle cx={119} cy={109} r={4} fill="#090B14" />
                  <circle cx={161} cy={109} r={4} fill="#090B14" />
                </>
              ) : blink ? (
                <>
                  <line x1={112} y1={108} x2={126} y2={108} stroke="#090B14" strokeWidth={4} strokeLinecap="round" />
                  <line x1={154} y1={108} x2={168} y2={108} stroke="#090B14" strokeWidth={4} strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx={120} cy={108} r={4.2} fill="#090B14" />
                  <circle cx={162} cy={108} r={4.2} fill="#090B14" />
                  <line x1={109} y1={103} x2={129} y2={103} stroke="#090B14" strokeWidth={3} />
                  <line x1={151} y1={103} x2={171} y2={103} stroke="#090B14" strokeWidth={3} />
                </>
              )}

              {renderMouth(140, 132)}
            </g>
          </g>
        </>
      );
    }

    // 4. HYPE ASSASSIN — Action Stickman (Flowing Scarf + Glowing Eyes)
    const eyeColor = mood === 'hype' ? '#FBBF24' : mood === 'salt' ? '#EF4444' : '#38BDF8';
    const scarfColor = mood === 'hype' ? '#FBBF24' : accent;

    const leftArm =
      mood === 'hype'
        ? 'M132 170 Q94 142 74 96'
        : mood === 'salt'
          ? 'M132 170 Q92 176 86 146'
          : mood === 'point'
            ? 'M132 170 Q96 190 98 220'
            : `M132 170 Q96 ${(186 + armWave * 0.6).toFixed(1)} 84 ${(156 - armWave).toFixed(1)}`;

    const rightArm =
      mood === 'hype'
        ? 'M148 170 Q190 140 208 94'
        : mood === 'salt'
          ? 'M148 170 Q192 174 198 144'
          : mood === 'point'
            ? 'M148 170 Q186 196 196 234'
            : `M148 170 Q190 ${(180 - armWave * 0.6).toFixed(1)} 204 ${(150 + armWave).toFixed(1)}`;

    return (
      <>
        {renderMoodFX(scarfColor)}
        <g transform={`translate(0, ${bobY.toFixed(1)})`}>
          <ellipse cx={140} cy={264} rx={54} ry={8} fill="#000000" opacity={0.38} />

          <path
            d={`M126 158 Q86 ${(168 + scarfWave1).toFixed(1)} 44 ${(152 - scarfWave2).toFixed(1)} Q76 ${(184 + scarfWave1 * 0.6).toFixed(1)} 122 170 Z`}
            fill={scarfColor}
            stroke="#090B14"
            strokeWidth={6}
            strokeLinejoin="round"
          />
          <path
            d={`M124 162 Q94 ${(188 + scarfWave2).toFixed(1)} 62 ${(190 + scarfWave1).toFixed(1)} Q90 ${(202 + scarfWave2 * 0.5).toFixed(1)} 126 174 Z`}
            fill="#EA580C"
            stroke="#090B14"
            strokeWidth={5.5}
            strokeLinejoin="round"
          />

          {renderStickLine('M136 226 L116 262', '#F1F5F9', 9, 18)}
          {renderStickLine('M144 226 L166 262', '#F1F5F9', 9, 18)}
          {renderStickLine(leftArm, '#F1F5F9', 8.5, 17)}
          {renderStickLine(rightArm, '#F1F5F9', 8.5, 17)}
          {renderStickLine('M140 156 L140 228', '#F1F5F9', 11, 21)}

          <path
            d="M114 152 Q140 166 166 152 L162 172 Q140 184 118 172 Z"
            fill={scarfColor}
            stroke="#090B14"
            strokeWidth={6}
            strokeLinejoin="round"
          />

          <g transform={`rotate(${headTilt.toFixed(1)} 140 148)`}>
            <circle cx={140} cy={112} r={44} fill="#111827" stroke="#090B14" strokeWidth={11} />
            <circle cx={140} cy={112} r={44} fill="#111827" stroke="#F1F5F9" strokeWidth={5} />
            <path d="M98 98 Q140 86 182 98" stroke={scarfColor} strokeWidth={8} strokeLinecap="round" fill="none" />

            {mood === 'hype' ? (
              <>
                <path d="M112 114 Q122 100 132 114" stroke={eyeColor} strokeWidth={6.5} strokeLinecap="round" fill="none" />
                <path d="M148 114 Q158 100 168 114" stroke={eyeColor} strokeWidth={6.5} strokeLinecap="round" fill="none" />
              </>
            ) : mood === 'salt' ? (
              <>
                <path d="M110 105 L132 115 L114 119 Z" fill={eyeColor} />
                <path d="M170 105 L148 115 L166 119 Z" fill={eyeColor} />
              </>
            ) : blink ? (
              <>
                <line x1={114} y1={112} x2={132} y2={112} stroke={eyeColor} strokeWidth={4.5} strokeLinecap="round" />
                <line x1={148} y1={112} x2={166} y2={112} stroke={eyeColor} strokeWidth={4.5} strokeLinecap="round" />
              </>
            ) : (
              <>
                <path d="M112 108 Q123 103 132 112 Q122 119 112 114 Z" fill={eyeColor} />
                <path d="M168 108 Q157 103 148 112 Q158 119 168 114 Z" fill={eyeColor} />
              </>
            )}

            {renderMouth(140, 134, '#F8FAFC')}
          </g>
        </g>
      </>
    );
  };

  const size = 380 * scale;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 280 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        overflow: 'visible',
        transform: `scale(${flipX ? -popScale : popScale}, ${popScale})`,
        transformOrigin: 'center bottom',
      }}
    >
      {renderCharacterBody()}
    </svg>
  );
};

export interface GamerStickmanOverlayProps extends GamerStickmanProps {
  /** Safe-zone-compliant layout preset for 1080x1920 gaming Reels */
  position?: StickmanPosition;
}

/**
 * Drop-in positioned wrapper tailored for 1080x1920 MLBB / Event Gaming Reels
 * (aligned to MlbbAvatarEvent gameplay window at y: 600..1092).
 */
export const GamerStickmanOverlay: React.FC<GamerStickmanOverlayProps> = ({
  position = 'top-center',
  scale,
  ...rest
}) => {
  if (position === 'top-left') {
    return (
      <div
        style={{
          position: 'absolute',
          top: 162,
          left: 44,
          zIndex: 20,
          pointerEvents: 'none',
        }}
      >
        <GamerStickman {...rest} scale={scale ?? 0.98} />
      </div>
    );
  }

  if (position === 'corner') {
    return (
      <div
        style={{
          position: 'absolute',
          top: 790,
          right: 18,
          zIndex: 30,
          pointerEvents: 'none',
        }}
      >
        <GamerStickman {...rest} scale={scale ?? 0.88} />
      </div>
    );
  }

  // Default: 'top-center' (sits cleanly above the y=600 gameplay frame, inside Reels safe zone)
  return (
    <div
      style={{
        position: 'absolute',
        top: 158,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 20,
        pointerEvents: 'none',
      }}
    >
      <GamerStickman {...rest} scale={scale ?? 1.12} />
    </div>
  );
};
