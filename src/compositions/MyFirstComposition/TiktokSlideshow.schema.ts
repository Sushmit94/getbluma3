/**
 * Schema file for TikTok Slideshow
 * 
 * Example usage with gym tips data
 */

import { z } from "zod";

export const tiktokSlideshowSchema = z.object({
  slides: z.array(
    z.object({
      imageUrl: z.string(),
      text: z.string(),
      slideNumber: z.number(),
    })
  ),
});

export type TiktokSlideshowProps = z.infer<typeof tiktokSlideshowSchema>;

// Example default props for gym tips slideshow
export const defaultTiktokSlideshowProps: TiktokSlideshowProps = {
  slides: [
    {
      slideNumber: 1,
      text: "Track your workouts!!!",
      imageUrl: "slide1.jpg", // Replace with actual image URLs
    },
    {
      slideNumber: 2,
      text: "Eat your proteins!!!",
      imageUrl: "slide2.jpg",
    },
    {
      slideNumber: 3,
      text: "Get enough sleep!!!",
      imageUrl: "slide3.jpg",
    },
    {
      slideNumber: 4,
      text: "Stay consistent!!!",
      imageUrl: "slide4.jpg",
    },
    {
      slideNumber: 5,
      text: "Progressive overload!!!",
      imageUrl: "slide5.jpg",
    },
    {
      slideNumber: 6,
      text: "Rest and recover!!!",
      imageUrl: "slide6.jpg",
    },
  ],
};