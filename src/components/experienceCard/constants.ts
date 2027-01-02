import { UseScrollOptions, Variants } from "framer-motion";
import { fadeLeft, pop, stagger } from "utils/animations";

export interface IExperienceCardAnimations {
  badge: Variants;
  bulletPoint: Variants;
  bulletPoints: Variants;
  card: Variants;
  container: Variants;
  date: Variants;
}

export const experienceCardAnimations: IExperienceCardAnimations = {
  badge: pop(),
  bulletPoint: fadeLeft(0.42, 14),
  bulletPoints: stagger(0.07, 0.22),
  card: fadeLeft(0.65, 36),
  container: stagger(0),
  date: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } },
  },
};

// The timeline reaches 62% of the screen height while scrolling
export const TIMELINE_OFFSET: UseScrollOptions["offset"] = [
  "start 0.62",
  "end 0.62",
];
export const DOT_MARGIN = "99999px 0px -38% 0px";
