/**
 * Font Loading for Remotion
 *
 * This file handles dynamic font loading with delayRender/continueRender.
 * This pattern is CRITICAL for Lambda rendering compatibility.
 *
 * Without this, fonts may not load before rendering starts,
 * resulting in fallback fonts in your videos.
 */
import { delayRender, continueRender, staticFile } from "remotion";

export const POPPINS = "Poppins";

// Only run in browser environment (not Node.js)
if (typeof window !== "undefined" && typeof FontFace !== "undefined") {
  // ============================================
  // Load Poppins Regular (400)
  // ============================================
  const waitForPoppins = delayRender("Loading Poppins Regular");
  const poppinsUrl = staticFile("fonts/Poppins/Poppins-Regular.ttf");

  const poppinsFont = new FontFace(
    POPPINS,
    `url('${poppinsUrl}') format('truetype')`,
    { weight: "400", style: "normal" }
  );

  poppinsFont
    .load()
    .then(() => {
      document.fonts.add(poppinsFont);
      console.log("[Font] Poppins Regular loaded");
      continueRender(waitForPoppins);
    })
    .catch((err) => {
      console.error("[Font] Poppins Regular failed:", err);
      // Continue even on error to prevent render timeout
      continueRender(waitForPoppins);
    });

  // ============================================
  // Load Poppins Bold (700)
  // ============================================
  const waitForPoppinsBold = delayRender("Loading Poppins Bold");
  const poppinsBoldUrl = staticFile("fonts/Poppins/Poppins-Bold.ttf");

  const poppinsBoldFont = new FontFace(
    POPPINS,
    `url('${poppinsBoldUrl}') format('truetype')`,
    { weight: "700", style: "normal" }
  );

  poppinsBoldFont
    .load()
    .then(() => {
      document.fonts.add(poppinsBoldFont);
      console.log("[Font] Poppins Bold loaded");
      continueRender(waitForPoppinsBold);
    })
    .catch((err) => {
      console.error("[Font] Poppins Bold failed:", err);
      // Continue even on error to prevent render timeout
      continueRender(waitForPoppinsBold);
    });
}
