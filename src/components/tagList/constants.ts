// Framer-motion
import { Variants } from "framer-motion";

// Utils
import { pop, stagger } from "utils/animations";

interface ITagListAnimations {
  container: Variants;
  tag: Variants;
}

export const tagListAnimations: ITagListAnimations = {
  container: stagger(0.06, 0.4),
  tag: pop(),
};
