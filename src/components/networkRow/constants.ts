// Framer-motion
import { Variants } from "framer-motion";

// Utils
import { fadeLeft, pop } from "utils/animations";

interface INetworkRowAnimations {
  content: Variants;
  progress: Variants;
  row: Variants;
  status: Variants;
}

export const networkRowAnimations: INetworkRowAnimations = {
  // The request that fails shakes its head
  content: {
    failed: { transition: { duration: 0.4 }, x: [0, -6, 6, -4, 4, 0] },
    idle: { x: 0 },
  },
  progress: {
    hidden: { opacity: 1, scaleX: 0 },
    visible: {
      opacity: [1, 1, 0],
      scaleX: [0, 1, 1],
      transition: { duration: 0.62, ease: "easeOut", times: [0, 0.75, 1] },
    },
  },
  row: fadeLeft(0.38, -22),
  status: pop(0.34),
};
