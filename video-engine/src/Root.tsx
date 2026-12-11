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
import {
  BagaimanaJikaPekerjaanDigantikanAI,
  EPISODE_DURATION_FRAMES as PEKERJAAN_AI_DURATION_FRAMES,
  EPISODE_FPS as PEKERJAAN_AI_FPS,
} from './episodes/BagaimanaJikaPekerjaanDigantikanAI';
import {
  BagaimanaJikaSalahPilihPasangan,
  EPISODE_DURATION_FRAMES as SALAH_PILIH_PASANGAN_DURATION_FRAMES,
  EPISODE_FPS as SALAH_PILIH_PASANGAN_FPS,
} from './episodes/BagaimanaJikaSalahPilihPasangan';
import {
  BagaimanaJikaAIJadiTempatCurhat,
  EPISODE_DURATION_FRAMES as AI_CURHAT_DURATION_FRAMES,
  EPISODE_FPS as AI_CURHAT_FPS,
} from './episodes/BagaimanaJikaAIJadiTempatCurhat';
import {
  BagaimanaJikaInternetMati7Hari,
  EPISODE_DURATION_FRAMES as INTERNET_MATI_DURATION_FRAMES,
  EPISODE_FPS as INTERNET_MATI_FPS,
} from './episodes/BagaimanaJikaInternetMati7Hari';
import {
  BagaimanaJikaSaldoRekeningDiAtasKepala,
  EPISODE_DURATION_FRAMES as SALDO_DURATION_FRAMES,
  EPISODE_FPS as SALDO_FPS,
} from './episodes/BagaimanaJikaSaldoRekeningDiAtasKepala';
import {
  MlbbAvatarEvent,
  EPISODE_DURATION_FRAMES as MLBB_AVATAR_DURATION_FRAMES,
  EPISODE_FPS as MLBB_AVATAR_FPS,
} from './event-gaming/MlbbAvatarEvent';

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
      <Composition
        id="BagaimanaJikaPekerjaanDigantikanAI"
        component={BagaimanaJikaPekerjaanDigantikanAI}
        durationInFrames={PEKERJAAN_AI_DURATION_FRAMES}
        fps={PEKERJAAN_AI_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="BagaimanaJikaSalahPilihPasangan"
        component={BagaimanaJikaSalahPilihPasangan}
        durationInFrames={SALAH_PILIH_PASANGAN_DURATION_FRAMES}
        fps={SALAH_PILIH_PASANGAN_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="BagaimanaJikaAIJadiTempatCurhat"
        component={BagaimanaJikaAIJadiTempatCurhat}
        durationInFrames={AI_CURHAT_DURATION_FRAMES}
        fps={AI_CURHAT_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="BagaimanaJikaInternetMati7Hari"
        component={BagaimanaJikaInternetMati7Hari}
        durationInFrames={INTERNET_MATI_DURATION_FRAMES}
        fps={INTERNET_MATI_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="BagaimanaJikaSaldoRekeningDiAtasKepala"
        component={BagaimanaJikaSaldoRekeningDiAtasKepala}
        durationInFrames={SALDO_DURATION_FRAMES}
        fps={SALDO_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="MlbbAvatarEvent"
        component={MlbbAvatarEvent}
        durationInFrames={MLBB_AVATAR_DURATION_FRAMES}
        fps={MLBB_AVATAR_FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
