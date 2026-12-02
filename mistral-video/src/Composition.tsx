import { Composition } from "remotion";
import { MistralIntro } from "./MistralIntro";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MistralIntro"
      component={MistralIntro}
      durationInFrames={600}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
