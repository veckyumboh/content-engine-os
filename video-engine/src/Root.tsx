import React from 'react';
import { Composition } from 'remotion';
import {
  BagaimanaJikaTidakMenikah,
  EPISODE_DURATION_FRAMES,
  EPISODE_FPS,
} from './episodes/BagaimanaJikaTidakMenikah';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BagaimanaJikaTidakMenikah"
        component={BagaimanaJikaTidakMenikah}
        durationInFrames={EPISODE_DURATION_FRAMES}
        fps={EPISODE_FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
