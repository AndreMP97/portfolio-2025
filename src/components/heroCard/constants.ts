// Framer motion
import { MotionProps, Variants } from "framer-motion";

// Utils
import { fadeUp, stagger } from "utils/animations";

interface IHeroCardAnimations {
  container: Variants;
  fact: Variants;
  facts: Variants;
  image: Variants;
  item: Variants;
  textContainer: Variants;
  title: Variants;
  word: Variants;
}

export const heroCardAnimations: IHeroCardAnimations = {
  container: stagger(0),
  fact: fadeUp(0.5, 16),
  facts: stagger(0.08, 0.4),
  image: fadeUp(0.5, 22),
  item: fadeUp(0.5, 22),
  textContainer: stagger(0.09),
  title: stagger(0.055),
  word: fadeUp(0.5, 34),
};

// A ring that spreads from the photo
export const heroImageInteraction: MotionProps = {
  whileHover: {
    boxShadow: ["0 0 0 0px #64ffda80", "0 0 0 22px #64ffda00"],
    scale: 1.05,
    transition: {
      boxShadow: { duration: 1, ease: "easeOut" },
      scale: { duration: 0.2 },
    },
  },
};
