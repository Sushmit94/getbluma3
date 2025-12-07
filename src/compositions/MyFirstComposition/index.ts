/**
 * Barrel export for TikTok Slideshow
 *
 * This pattern allows clean imports:
 * import { TiktokSlideshow, tiktokSlideshowSchema, calculateTiktokSlideshowMetadata } from './compositions/MyFirstComposition/TiktokSlideshow';
 */
export { 
  TiktokSlideshow,
  calculateTiktokSlideshowMetadata,
  tiktokSlideshowSchema,
} from "./TiktokSlideshow";

export {
  defaultTiktokSlideshowProps,
  type TiktokSlideshowProps,
} from "./TiktokSlideshow.schema";