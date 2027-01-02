import { Variants } from "framer-motion";
import { fadeUp } from "utils/animations";

export interface IAboutAnimations {
  highlight: Variants;
  paragraph: Variants;
}

export const aboutParagraphAnimations: IAboutAnimations = {
  // The marker goes over the text from left to right
  highlight: {
    hidden: { backgroundSize: "0% 100%" },
    visible: {
      backgroundSize: "100% 100%",
      transition: { delay: 0.5, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] },
    },
  },
  paragraph: fadeUp(0.6, 18),
};
