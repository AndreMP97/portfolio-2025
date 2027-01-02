// Framer-motion
import { Variants } from "framer-motion";

// Utils
import { fadeUp } from "utils/animations";

interface IFooterAnimations {
  container: Variants;
}

export const footerAnimations: IFooterAnimations = {
  container: fadeUp(0.6, 12),
};
