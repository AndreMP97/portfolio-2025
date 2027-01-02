// Constants
import { fadeUp, stagger } from "utils/animations";

// Framer-motion
import { Variants } from "framer-motion";

interface ISkillsAnimations {
  card: Variants;
  container: Variants;
}

export const skillsAnimations: ISkillsAnimations = {
  card: fadeUp(0.6, 28),
  container: stagger(0.08),
};
