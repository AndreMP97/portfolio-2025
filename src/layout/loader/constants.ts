import { Variants, Transition } from "framer-motion";

const panelTransition: Transition = {
  delay: 0.1,
  duration: 0.9,
  ease: [0.7, 0, 0.2, 1],
};

const seamTransition: Transition = {
  delay: 1.15,
  duration: 0.6,
  ease: "easeIn",
};

export const panelVariants: Variants = {
  // Desktop (horizontal)
  hiddenDown: { y: 0 },
  hiddenLeft: { x: 0 },
  hiddenRight: { x: 0 },
  hiddenUp: { y: 0 },
  slideDown: { transition: panelTransition, y: "100%" },
  slideLeft: { transition: panelTransition, x: "-100%" },
  slideRight: { transition: panelTransition, x: "100%" },
  slideUp: { transition: panelTransition, y: "-100%" },
};

export const signatureVariants: Variants = {
  hop: {
    transition: { delay: 1.25, duration: 0.5, ease: "easeInOut" },
    y: [0, -10, 0],
  },
};

// Mint lines that grow along the seam between the two panels
export const seamVariants: Variants = {
  hidden: { opacity: 1, scaleX: 0, scaleY: 0 },
  leave: { opacity: 0, transition: { duration: 0.25 } },
  visible: {
    opacity: 1,
    scaleX: 1,
    scaleY: 1,
    transition: { ...seamTransition, scaleX: seamTransition },
  },
};

export const glowVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  leave: { opacity: 0, transition: { duration: 0.25 } },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.7, ease: "easeOut" },
  },
};

// Faint copies that follow the signature
export const signatureTrail = [
  { delay: 0.07, id: "near", opacity: 0.34 },
  { delay: 0.13, id: "far", opacity: 0.2 },
];

export const FLIGHT_DURATION = 1.05;
export const SIGNATURE_ROTATION = -12;
