// Framer-motion
import { Variants } from "framer-motion";

interface ISectionAnimations {
  title: Variants;
}

export const sectionAnimations: ISectionAnimations = {
  title: {
    hidden: { clipPath: "inset(0% 100% 0% 0%)", opacity: 0, x: -14 },
    visible: {
      clipPath: "inset(-10% -5% -20% 0%)",
      opacity: 1,
      transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] },
      x: 0,
    },
  },
};
