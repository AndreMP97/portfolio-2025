import { Variants } from "framer-motion";
import { fadeUp, stagger } from "utils/animations";

export interface IContactCardAnimations {
  button: Variants;
  buttons: Variants;
  container: Variants;
  content: Variants;
  email: Variants;
  item: Variants;
}

export const contactCardAnimations: IContactCardAnimations = {
  button: fadeUp(0.6, 16),
  buttons: stagger(0.1, 0.22),
  container: stagger(0),
  content: stagger(0.12),
  // The underline grows below the email
  email: {
    hidden: { backgroundSize: "0% 2px" },
    visible: {
      backgroundSize: "100% 2px",
      transition: { delay: 0.45, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] },
    },
  },
  item: fadeUp(0.6, 16),
};
