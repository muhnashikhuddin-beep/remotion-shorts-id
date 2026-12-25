import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { QASHR_SCENES, QASHR_VIDEO, secToFrame } from "../data/qashrTimeline";
import { QashrBackdrop, SceneStage } from "../scenes/qashr/QashrLayout";
import { Scene1HookTitle } from "../scenes/qashr/Scene1HookTitle";
import { Scene2TarifEffects } from "../scenes/qashr/Scene2TarifEffects";
import { Scene3Arkan } from "../scenes/qashr/Scene3Arkan";
import { Scene4Classification } from "../scenes/qashr/Scene4Classification";
import { Scene5FourWays } from "../scenes/qashr/Scene5FourWays";
import { Scene6Practice1 } from "../scenes/qashr/Scene6Practice1";
import { Scene7Practice2 } from "../scenes/qashr/Scene7Practice2";
import { Scene8Outro } from "../scenes/qashr/Scene8Outro";

const SCENE_LIST = [
  { timing: QASHR_SCENES.scene1, Component: Scene1HookTitle },
  { timing: QASHR_SCENES.scene2, Component: Scene2TarifEffects },
  { timing: QASHR_SCENES.scene3, Component: Scene3Arkan },
  { timing: QASHR_SCENES.scene4, Component: Scene4Classification },
  { timing: QASHR_SCENES.scene5, Component: Scene5FourWays },
  { timing: QASHR_SCENES.scene6, Component: Scene6Practice1 },
  { timing: QASHR_SCENES.scene7, Component: Scene7Practice2 },
  { timing: QASHR_SCENES.scene8, Component: Scene8Outro },
] as const;

export const BabQashr: React.FC = () => {
  const frame = useCurrentFrame();

  const currentScene =
    SCENE_LIST.find(
      ({ timing }) => frame >= secToFrame(timing.startSec) && frame < secToFrame(timing.endSec),
    ) ?? SCENE_LIST[SCENE_LIST.length - 1];

  return (
    <AbsoluteFill>
      <Audio src={staticFile(QASHR_VIDEO.audioSrc)} />

      <QashrBackdrop chapterLabel={currentScene.timing.label} />

      {SCENE_LIST.map(({ timing, Component }) => {
        const from = secToFrame(timing.startSec);
        const to =
          timing.id === QASHR_SCENES.scene8.id
            ? QASHR_VIDEO.durationInFrames
            : secToFrame(timing.endSec);
        const durationInFrames = Math.max(1, to - from);

        return (
          <Sequence
            key={timing.id}
            name={timing.label}
            from={from}
            durationInFrames={durationInFrames}
          >
            <SceneStage durationInFrames={durationInFrames}>
              <Component />
            </SceneStage>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
