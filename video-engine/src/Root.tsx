import React from 'react';
import { Composition } from 'remotion';
import {
  BagaimanaJikaTidakMenikah,
  EPISODE_DURATION_FRAMES,
  EPISODE_FPS,
} from './episodes/BagaimanaJikaTidakMenikah';
import {
  BagaimanaJikaKayaRayaTibaTiba,
  EPISODE_DURATION_FRAMES as KAYA_RAYA_DURATION_FRAMES,
  EPISODE_FPS as KAYA_RAYA_FPS,
} from './episodes/BagaimanaJikaKayaRayaTibaTiba';
import {
  BagaimanaJikaTidakPunyaTeman,
  EPISODE_DURATION_FRAMES as TIDAK_PUNYA_TEMAN_DURATION_FRAMES,
  EPISODE_FPS as TIDAK_PUNYA_TEMAN_FPS,
} from './episodes/BagaimanaJikaTidakPunyaTeman';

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
      <Composition
        id="BagaimanaJikaKayaRayaTibaTiba"
        component={BagaimanaJikaKayaRayaTibaTiba}
        durationInFrames={KAYA_RAYA_DURATION_FRAMES}
        fps={KAYA_RAYA_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="BagaimanaJikaTidakPunyaTeman"
        component={BagaimanaJikaTidakPunyaTeman}
        durationInFrames={TIDAK_PUNYA_TEMAN_DURATION_FRAMES}
        fps={TIDAK_PUNYA_TEMAN_FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
