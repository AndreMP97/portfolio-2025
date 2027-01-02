// Framer-motion
import { Transition, Variants } from "framer-motion";

// Utils
import { fadeUp } from "utils/animations";

interface IInspectorAnimations {
  container: Variants;
  scanLine: Variants;
}

export const inspectorAnimations: IInspectorAnimations = {
  container: fadeUp(0.6, 30),
  // Sweeps down the panel each time a tab opens
  scanLine: {
    hidden: { opacity: 0.9, y: "0%" },
    visible: {
      opacity: 0,
      transition: { duration: 0.7, ease: "easeInOut" },
      y: "100%",
    },
  },
};

export const tabUnderlineTransition: Transition = {
  duration: 0.35,
  ease: [0.3, 0.8, 0.2, 1],
};
