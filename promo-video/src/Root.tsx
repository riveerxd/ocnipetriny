import "./index.css";
import "./fonts";
import { Composition } from "remotion";
import { OcniPromo, TOTAL } from "./OcniPromo";
import { GlassesScene, GLASSES_SCENE } from "./scenes/GlassesScene";

/**
 * `OcniPromo` is the deliverable: 1920 x 1080, 30 fps, 30.000 s.
 *
 * `OcniGlasses` is the opening shot on its own and stays silent - it is the clip
 * for the site itself and for a social post, both of which autoplay muted. Its
 * length is `GLASSES_SCENE`, not a number typed here, so the two can never
 * quietly stop being the same footage.
 */
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="OcniPromo"
      component={OcniPromo}
      durationInFrames={TOTAL}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ hasAudio: false }}
    />
    <Composition
      id="OcniGlasses"
      component={GlassesScene}
      durationInFrames={GLASSES_SCENE}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);
