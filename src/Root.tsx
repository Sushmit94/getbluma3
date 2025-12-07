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
  TiktokSlideshow,
  calculateTiktokSlideshowMetadata,
  tiktokSlideshowSchema,
} from "./compositions/MyFirstComposition/TiktokSlideshow";
import { defaultTiktokSlideshowProps } from "./compositions/MyFirstComposition/TiktokSlideshow.schema";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ============================================
          MyFirstComposition
          - Portrait format (1080x1920) for TikTok/Reels
          - 5 seconds at 30fps (150 frames)
          ============================================ */}
      {/* <Composition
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
      /> */}

      {/* ============================================
          TikTok Slideshow
          - Portrait format (1080x1920) for TikTok/Reels
          - 12 seconds at 30fps (360 frames for 6 slides)
          - 2 seconds per slide with slide transitions
          ============================================ */}
      <Composition
        id="TiktokSlideshow"
        component={TiktokSlideshow}
        calculateMetadata={calculateTiktokSlideshowMetadata}
        schema={tiktokSlideshowSchema}
        defaultProps={defaultTiktokSlideshowProps}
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