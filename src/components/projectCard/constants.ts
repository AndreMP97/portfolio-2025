import { SpringOptions, Variants } from "framer-motion";
import { fadeUp } from "utils/animations";

export interface IProjectCardAnimations {
  container: Variants;
  image: Variants;
}

export const projectCardAnimations: IProjectCardAnimations = {
  container: fadeUp(0.75, 40),
  // The image unrolls from the top
  image: {
    hidden: { clipPath: "inset(0% 0% 100% 0%)" },
    visible: {
      clipPath: "inset(0% 0% 0% 0%)",
      transition: { delay: 0.12, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] },
    },
  },
};

// How much the card tilts to each side, in degrees
export const TILT_X = 2;
export const TILT_Y = 2.5;

export const tiltSpring: SpringOptions = { damping: 25, stiffness: 250 };
