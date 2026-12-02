import decor from "../assets/work/decor.jpg";
import painting from "../assets/work/painting.jpg";
import curtains from "../assets/work/curtains.jpg";
import cleaning from "../assets/work/cleaning.jpg";

/**
 * How to add a reel:
 *
 *  YouTube  -> { source: "youtube", ref: "<video id>" }
 *              e.g. https://www.youtube.com/shorts/AbC123xyz  -> ref: "AbC123xyz"
 *              The thumbnail is fetched automatically (you can still pass your own).
 *
 *  Instagram -> { source: "instagram", ref: "<shortcode>", thumbnail: <your image> }
 *              e.g. https://www.instagram.com/reel/C9xYz12AbCd/ -> ref: "C9xYz12AbCd"
 *              Instagram gives no public thumbnail, so add one yourself.
 *
 *  Your own video file -> { source: "file", ref: "/videos/my-reel.mp4", thumbnail: <image> }
 *              Put the mp4 in /public/videos. This is the only option that
 *              plays with no platform branding at all.
 *
 * Entries whose ref is "REPLACE_ME" are placeholders. Replace them with real ones.
 */
export type Reel = {
  id: string;
  title: string;
  source: "youtube" | "instagram" | "file";
  ref: string;
  thumbnail?: string;
};

export const REELS: Reel[] = [
  { id: "r1", title: "Living room makeover", source: "youtube", ref: "REPLACE_ME", thumbnail: decor },
  { id: "r2", title: "Office wall painting", source: "instagram", ref: "REPLACE_ME", thumbnail: painting },
  { id: "r3", title: "Curtains fitted in a day", source: "youtube", ref: "REPLACE_ME", thumbnail: curtains },
  { id: "r4", title: "Deep cleaning, before and after", source: "instagram", ref: "REPLACE_ME", thumbnail: cleaning },
];