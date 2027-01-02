// Framer-motion
import { Variants } from "framer-motion";

// Utils
import { fadeLeft, pop, stagger, typewriter } from "utils/animations";

interface IConsolePanelAnimations {
  container: Variants;
  form: Variants;
  line: Variants;
  lines: Variants;
  suggestion: Variants;
  suggestions: Variants;
}

export const consolePanelAnimations: IConsolePanelAnimations = {
  container: stagger(0),
  form: {
    ...fadeLeft(0.3, -12),
    visible: {
      opacity: 1,
      transition: { delay: 0.62, duration: 0.3 },
      x: 0,
    },
  },
  line: typewriter(0.36),
  lines: stagger(0.19, 0.12),
  suggestion: pop(0.34),
  suggestions: stagger(0.07, 0.74),
};

// Only the last lines are typed again when the console opens
export const TYPED_LINES = 5;

// Longer texts are cut before they are printed
export const MAX_COMMAND_LENGTH = 60;
