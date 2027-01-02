// Framer-motion
import { Variants } from "framer-motion";

// Utils
import { stagger, typewriter } from "utils/animations";

interface IElementsPanelAnimations {
  container: Variants;
  highlightedLine: Variants;
  line: Variants;
}

const line = typewriter();

export const elementsPanelAnimations: IElementsPanelAnimations = {
  container: stagger(0.15, 0.12),
  // Flashes once all the lines are typed
  highlightedLine: {
    hidden: line.hidden,
    visible: {
      ...line.visible,
      backgroundColor: ["#64ffda1c", "#64ffda4d", "#64ffda1c"],
      transition: {
        ...("transition" in line.visible ? line.visible.transition : {}),
        backgroundColor: { delay: 1.15, duration: 0.7 },
      },
    },
  },
  line,
};
