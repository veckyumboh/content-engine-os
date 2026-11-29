import React from 'react';
import {
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export type IllustrationMotion = 'zoom-in' | 'zoom-out' | 'float';

interface SceneIllustrationProps {
  src: string;
  startSec: number;
  width?: number;
  height?: number;
  motion?: IllustrationMotion;
}

/**
 * Seamlessly blends a generated raw-ink zine illustration onto the matte dark
 * @whatif canvas (zero hard box borders) with smooth spring entrance and subtle
 * Ken Burns / breathing motion.
 */
export const SceneIllustration: React.FC<SceneIllustrationProps> = ({
  src,
  startSec,
  width = 560,
  height = 420,
  motion = 'zoom-in',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.round(startSec * fps);
  const localFrame = Math.max(0, frame - startFrame);
  const localSec = localFrame / fps;

  const enter = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 18, stiffness: 110, mass: 0.9 },
  });

  const opacity = interpolate(enter, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const enterY = interpolate(enter, [0, 1], [22, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const floatY = Math.sin(localSec * 1.9) * 5;
  const scale =
    motion === 'zoom-in'
      ? interpolate(localSec, [0, 9], [0.98, 1.07], { extrapolateRight: 'clamp' })
      : motion === 'zoom-out'
        ? interpolate(localSec, [0, 9], [1.08, 0.99], { extrapolateRight: 'clamp' })
        : 1.02;

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
        transform: `translateY(${(enterY + floatY).toFixed(2)}px)`,
        overflow: 'hidden',
        mixBlendMode: 'lighten',
        WebkitMaskImage:
          'radial-gradient(ellipse 76% 76% at 50% 50%, #000000 54%, transparent 100%)',
        maskImage:
          'radial-gradient(ellipse 76% 76% at 50% 50%, #000000 54%, transparent 100%)',
      }}
    >
      <Img
        src={src}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          transform: `scale(${scale.toFixed(4)})`,
          filter: 'contrast(1.08)',
        }}
      />
    </div>
  );
};
