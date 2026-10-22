import { Composition } from "remotion";
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from "./timeline";
import { Flip3D } from "./effects/Flip3D";

export const Root = () => (
  <Composition
    id="3d-flip"
    component={Flip3D}
    durationInFrames={DURATION_IN_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
