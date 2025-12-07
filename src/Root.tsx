/**
 * Remotion Root Component
 *
 * This file registers all compositions with Remotion.
 * Each <Composition> becomes available in Remotion Studio and for rendering.
 */
import "./index.css";
import "./load-fonts.css";
import { Composition } from "remotion";
import {
  MyFirstComposition,
  myFirstCompositionSchema,
} from "./compositions/MyFirstComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ============================================
          MyFirstComposition
          - Portrait format (1080x1920) for TikTok/Reels
          - 5 seconds at 30fps (150 frames)
          ============================================ */}
      <Composition
        id="MyFirstComposition"
        component={MyFirstComposition}
        durationInFrames={150} // 5 seconds at 30fps
        fps={30}
        width={1080}
        height={1920}
        schema={myFirstCompositionSchema}
        defaultProps={{
          title: "Hello Bluma!",
          subtitle: "Your first Remotion composition",
          backgroundColor: "#1a1a1a",
          textColor: "#ffffff",
        }}
      />

      {/* ============================================
          Add more compositions here as you build them.

          Example:
          <Composition
            id="MySecondComposition"
            component={MySecondComposition}
            durationInFrames={300}
            fps={30}
            width={1080}
            height={1920}
            schema={mySecondCompositionSchema}
            defaultProps={{ ... }}
          />
          ============================================ */}
    </>
  );
};
