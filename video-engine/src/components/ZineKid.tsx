import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export type ZineKidMood = 'deadpan' | 'shocked' | 'thinking';

interface ZineKidProps {
  mood?: ZineKidMood;
  accentColor?: string;
  symbol?: '?' | '!' | 'none';
  scale?: number;
}

/**
 * Official @whatif mascot: Deadpan Zine Kid (raw ink sketch, boxy hoodie,
 * diagonal totebag strap, wired earphone, deadpan under-eye expression).
 */
export const ZineKid: React.FC<ZineKidProps> = ({
  mood = 'deadpan',
  accentColor = '#d9f99d',
  symbol = '?',
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle alive breathing & floating question mark
  const breathY = Math.sin((frame / fps) * 2.2) * 4;
  const floatQ = Math.sin((frame / fps) * 3.1) * 7;
  const tiltQ = Math.sin((frame / fps) * 2.4) * 4;

  // Natural blink every ~3.4 seconds
  const blinkCycle = frame % Math.round(fps * 3.4);
  const isBlinking = mood !== 'shocked' && blinkCycle >= 0 && blinkCycle <= 4;
  const eyeScaleY = isBlinking ? 0.15 : 1;

  // Slight subtle head nod
  const headTilt = interpolate(Math.sin((frame / fps) * 1.5), [-1, 1], [-1.5, 1.5]);

  return (
    <svg
      width={520 * scale}
      height={540 * scale}
      viewBox="0 0 520 540"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: 'visible' }}
    >
      {/* Subtle hand-drawn aura lines */}
      <g opacity={0.7}>
        <path d="M126 176 L92 162" stroke={accentColor} strokeWidth="4" strokeLinecap="round" />
        <path d="M138 122 L114 96" stroke={accentColor} strokeWidth="4" strokeLinecap="round" />
        <path d="M394 176 L428 164" stroke={accentColor} strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Floating crooked ink symbol (? or !) */}
      {symbol !== 'none' && (
        <g transform={`translate(0, ${floatQ.toFixed(2)}) rotate(${tiltQ.toFixed(2)} 368 92)`}>
          {symbol === '?' ? (
            <>
              <path
                d="M342 54 C354 32, 396 34, 394 64 C392 86, 366 90, 364 114"
                stroke={accentColor}
                strokeWidth="7.5"
                strokeLinecap="round"
              />
              <circle cx="364" cy="134" r="5.5" fill={accentColor} />
            </>
          ) : (
            <>
              <path d="M368 42 L364 112" stroke={accentColor} strokeWidth="8" strokeLinecap="round" />
              <circle cx="363" cy="134" r="5.5" fill={accentColor} />
            </>
          )}
        </g>
      )}

      {/* Body group (subtle breathing) */}
      <g transform={`translate(0, ${breathY.toFixed(2)})`}>
        {/* Boxy oversized hoodie */}
        <path
          d="M136 510 L152 344 C156 304, 186 286, 224 282 L298 282 C338 286, 368 306, 374 348 L392 510"
          fill="#18191D"
          stroke="#F4F1EA"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Collar & hoodie drawstrings */}
        <path d="M214 282 C230 314, 290 314, 306 282" stroke="#F4F1EA" strokeWidth="6" strokeLinecap="round" />
        <path d="M242 308 C239 342, 241 372, 236 402" stroke={accentColor} strokeWidth="4.5" strokeLinecap="round" />
        <path d="M280 308 C284 338, 281 362, 286 386" stroke={accentColor} strokeWidth="4.5" strokeLinecap="round" />
        {/* Hands tucked lazily in pockets */}
        <path d="M174 378 C178 424, 194 452, 224 456" stroke="#F4F1EA" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M348 378 C344 424, 326 452, 298 456" stroke="#F4F1EA" strokeWidth="5.5" strokeLinecap="round" />
        {/* Diagonal totebag strap */}
        <path d="M188 288 L342 508" stroke="#F4F1EA" strokeWidth="11" strokeLinecap="round" opacity="0.92" />

        {/* Head group */}
        <g transform={`rotate(${headTilt.toFixed(2)} 262 240)`}>
          <path
            d="M188 214 C174 174, 192 122, 234 108 C248 92, 286 92, 302 110 C342 124, 352 174, 336 216 C328 256, 302 280, 262 280 C220 280, 196 254, 188 214 Z"
            fill="#F4F1EA"
            stroke="#F4F1EA"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          {/* Messy indie fringe */}
          <path
            d="M184 166 C188 106, 228 84, 266 86 C312 88, 344 114, 344 168 C326 154, 304 164, 286 150 C264 166, 238 150, 218 164 C204 156, 192 162, 184 166 Z"
            fill="#18191D"
            stroke="#F4F1EA"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Stray hair tufts */}
          <path d="M244 88 C240 72, 250 64, 258 70" stroke="#F4F1EA" strokeWidth="5" strokeLinecap="round" />
          <path d="M276 86 C284 68, 298 68, 296 82" stroke="#F4F1EA" strokeWidth="5" strokeLinecap="round" />

          {/* Eyes by mood */}
          {mood === 'deadpan' && (
            <g transform={`translate(0, ${(1 - eyeScaleY) * 200}) scale(1, ${eyeScaleY})`}>
              <line x1="216" y1="196" x2="250" y2="198" stroke="#121316" strokeWidth="6.5" strokeLinecap="round" />
              <circle cx="235" cy="204" r="5" fill="#121316" />
              <line x1="274" y1="198" x2="308" y2="195" stroke="#121316" strokeWidth="6.5" strokeLinecap="round" />
              <circle cx="292" cy="204" r="5" fill="#121316" />
            </g>
          )}
          {mood === 'shocked' && (
            <g>
              <circle cx="234" cy="200" r="14" stroke="#121316" strokeWidth="5.5" fill="#FFFFFF" />
              <circle cx="234" cy="200" r="4.5" fill="#121316" />
              <circle cx="290" cy="200" r="14" stroke="#121316" strokeWidth="5.5" fill="#FFFFFF" />
              <circle cx="290" cy="200" r="4.5" fill="#121316" />
            </g>
          )}
          {mood === 'thinking' && (
            <g>
              <path d="M216 202 L248 192" stroke="#121316" strokeWidth="6" strokeLinecap="round" />
              <circle cx="236" cy="206" r="5" fill="#121316" />
              <path d="M276 192 L308 202" stroke="#121316" strokeWidth="6" strokeLinecap="round" />
              <circle cx="288" cy="206" r="5" fill="#121316" />
            </g>
          )}

          {/* Subtle under-eye bags */}
          <path d="M220 218 C229 224, 241 224, 248 218" stroke="#121316" strokeWidth="2.5" strokeLinecap="round" opacity="0.42" />
          <path d="M276 218 C285 224, 297 224, 304 218" stroke="#121316" strokeWidth="2.5" strokeLinecap="round" opacity="0.42" />

          {/* Tiny nose */}
          <path d="M262 212 L258 228 L266 229" stroke="#121316" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

          {/* Mouth by mood */}
          {mood === 'deadpan' && (
            <path d="M244 250 C258 248, 272 246, 282 241" stroke="#121316" strokeWidth="5" strokeLinecap="round" />
          )}
          {mood === 'shocked' && (
            <ellipse cx="262" cy="252" rx="10" ry="13" stroke="#121316" strokeWidth="5" fill="#121316" />
          )}
          {mood === 'thinking' && (
            <path d="M244 252 C254 244, 268 258, 280 248" stroke="#121316" strokeWidth="5" strokeLinecap="round" />
          )}

          {/* Wired earphone */}
          <circle cx="186" cy="212" r="7" fill={accentColor} stroke="#121316" strokeWidth="3" />
          <path d="M186 219 C182 254, 198 282, 212 316" stroke={accentColor} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
};
