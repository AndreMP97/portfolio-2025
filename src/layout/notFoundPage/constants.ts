// Framer-motion
import { MotionProps, Variants } from "framer-motion";

// Utils
import { stagger } from "utils/animations";

interface INotFoundPageAnimations {
  code: Variants;
  digit: Variants;
}

export const notFoundPageAnimations: INotFoundPageAnimations = {
  code: stagger(0.12),
  // The digits drop in
  digit: {
    hidden: { opacity: 0, rotate: -10, y: -60 },
    visible: {
      opacity: 1,
      rotate: 0,
      transition: { duration: 0.7, ease: [0.2, 0.9, 0.3, 1.3] },
      y: 0,
    },
  },
};

export const digitInteraction: MotionProps = {
  whileHover: { rotate: [0, -9, 7, 0], transition: { duration: 0.6 } },
};
