/**
 * TikTok Photo Slideshow - Gym Tips Style
 *
 * Features:
 * - 6 image slideshow with horizontal slide transitions
 * - 2 seconds per slide (60 frames at 30fps)
 * - Center text overlay with white text and black stroke
 * - Images fill the screen
 * - Total duration: 12 seconds
 */

import React from "react";
import { z } from "zod";
import {
  AbsoluteFill,
  Img,
  Sequence,
  useCurrentFrame,
  interpolate,
  staticFile,
} from "remotion";

// Schema for slideshow data
export const tiktokSlideshowSchema = z.object({
  slides: z.array(
    z.object({
      imageUrl: z.string(),
      text: z.string(),
      slideNumber: z.number(),
    })
  ),
});

type TiktokSlideshowProps = z.infer<typeof tiktokSlideshowSchema>;

// Metadata calculation
export const calculateTiktokSlideshowMetadata = ({ 
  props 
}: { 
  props: TiktokSlideshowProps 
}) => {
  const slideDuration = 60; // 2 seconds at 30fps
  const durationInFrames = props.slides.length * slideDuration;

  return {
    durationInFrames,
    fps: 30,
    width: 1080,
    height: 1920,
  };
};

export const TiktokSlideshow: React.FC<TiktokSlideshowProps> = ({ slides }) => {
  const slideDuration = 60; // 2 seconds per slide at 30fps

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {slides.map((slide, index) => (
        <Sequence
          key={index}
          from={index * slideDuration}
          durationInFrames={slideDuration}
        >
          <SlideComponent
            imageUrl={slide.imageUrl}
            text={slide.text}
            slideNumber={slide.slideNumber}
            isLast={index === slides.length - 1}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

/**
 * Individual Slide Component with slide-in animation
 */
const SlideComponent: React.FC<{
  imageUrl: string;
  text: string;
  slideNumber: number;
  isLast: boolean;
}> = ({ imageUrl, text, slideNumber, isLast }) => {
  const frame = useCurrentFrame();
  
  // Slide in animation from right (first 15 frames = 0.5 seconds)
  const slideIn = interpolate(
    frame,
    [0, 15],
    [1080, 0], // Start off-screen right, end at position 0
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill>
      {/* Image container with slide animation */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          transform: `translateX(${slideIn}px)`,
        }}
      >
        {/* Background Image - Full Screen */}
        <Img
          src={imageUrl.startsWith("http") ? imageUrl : staticFile(imageUrl)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        {/* Dark overlay for better text readability */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.3)",
          }}
        />

        {/* Text Overlay - Centered */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "90%",
            maxWidth: "900px",
            zIndex: 10,
          }}
        >
          <h1
            style={{
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: "72px",
              fontWeight: "700",
              color: "#FFFFFF",
              textAlign: "center",
              margin: 0,
              lineHeight: 1.3,
              textShadow:
                "rgb(0, 0, 0) 3px 0px 0px, rgb(0, 0, 0) 2.83487px 0.981584px 0px, rgb(0, 0, 0) 2.35766px 1.85511px 0px, rgb(0, 0, 0) 1.62091px 2.52441px 0px, rgb(0, 0, 0) 0.705713px 2.91581px 0px, rgb(0, 0, 0) -0.287171px 2.98622px 0px, rgb(0, 0, 0) -1.24844px 2.72789px 0px, rgb(0, 0, 0) -2.07227px 2.16926px 0px, rgb(0, 0, 0) -2.66798px 1.37182px 0px, rgb(0, 0, 0) -2.96998px 0.42336px 0px, rgb(0, 0, 0) -2.94502px -0.571704px 0px, rgb(0, 0, 0) -2.59586px -1.50383px 0px, rgb(0, 0, 0) -1.96093px -2.27041px 0px, rgb(0, 0, 0) -1.11013px -2.78704px 0px, rgb(0, 0, 0) -0.137119px -2.99686px 0px, rgb(0, 0, 0) 0.850987px -2.87677px 0px, rgb(0, 0, 0) 1.74541px -2.43999px 0px, rgb(0, 0, 0) 2.44769px -1.73459px 0px, rgb(0, 0, 0) 2.88051px -0.838247px 0px",
              wordWrap: "break-word",
            }}
          >
            {slideNumber}. {text}
          </h1>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default TiktokSlideshow;