import { Variants } from "framer-motion";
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
  // The card already moves, so the bullet points only fade
  bulletPoint: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.42 } },
  },
  bulletPoints: stagger(0.07, 0.22),
  card: fadeLeft(0.65, 36),
  container: stagger(0),
  date: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } },
  },
};
