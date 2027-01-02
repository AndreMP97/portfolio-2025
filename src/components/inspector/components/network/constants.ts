// Framer-motion
import { Variants } from "framer-motion";

// Utils
import { stagger } from "utils/animations";

interface INetworkPanelAnimations {
  container: Variants;
}

// Seconds between each request
const ROW_STAGGER = 0.17;

export const networkPanelAnimations: INetworkPanelAnimations = {
  container: stagger(ROW_STAGGER, 0.1),
};

// Milliseconds until the first answer, and between each one
export const FIRST_RESPONSE_DELAY = 600;
export const RESPONSE_INTERVAL = ROW_STAGGER * 1000;
