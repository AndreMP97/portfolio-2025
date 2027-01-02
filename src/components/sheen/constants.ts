// Framer-motion
import { Variants } from "framer-motion";

interface ISheenAnimations {
  light: Variants;
}

export const sheenAnimations: ISheenAnimations = {
  light: {
    hover: {
      transition: { duration: 0.9, ease: "easeInOut" },
      x: ["-110%", "110%"],
    },
  },
};
