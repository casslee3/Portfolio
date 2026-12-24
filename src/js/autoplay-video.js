import { prefersReducedMotion } from "./motion.js";

/** Start silent demo videos on load, unless the visitor prefers reduced motion. */
export function initAutoplayVideos(videos) {
  if (prefersReducedMotion()) return;
  for (const video of videos) {
    video.muted = true;
    // Browsers can refuse autoplay (e.g. low power mode); the poster and controls stay usable.
    video.play().catch(() => {});
  }
}
