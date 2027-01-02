// Framer-motion
import { SpringOptions, UseScrollOptions } from "framer-motion";

// The timeline reaches 62% of the screen height while scrolling
export const TIMELINE_OFFSET: UseScrollOptions["offset"] = [
  "start 0.62",
  "end 0.62",
];
export const DOT_MARGIN = "99999px 0px -38% 0px";

// Scrolling moves in steps, the spring makes the line glide between them
export const timelineSpring: SpringOptions = {
  damping: 34,
  restDelta: 0.001,
  stiffness: 220,
};
