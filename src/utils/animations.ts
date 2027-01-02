// Framer-motion
import { steps, Variants } from "framer-motion";

/**
 * Fade upward animation-
 */
export const fadeUp = (duration = 0.6, distance = 20): Variants => ({
  hidden: { opacity: 0, y: distance },
  visible: { opacity: 1, transition: { duration }, y: 0 },
});

/**
 * Fade downward animation.
 */
export const fadeDown = (duration = 0.6, distance = 20): Variants => ({
  hidden: { opacity: 0, y: -distance },
  visible: { opacity: 1, transition: { duration }, y: 0 },
});

/**
 * Fade from the right animation.
 */
export const fadeLeft = (duration = 0.6, distance = 20): Variants => ({
  hidden: { opacity: 0, x: distance },
  visible: { opacity: 1, transition: { duration, ease: "easeOut" }, x: 0 },
});

/**
 * Pop animation.
 */
export const pop = (duration = 0.38): Variants => ({
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration, ease: [0.2, 0.9, 0.3, 1.5] },
  },
});

/**
 * Only staggers the children animations.
 */
export const stagger = (
  staggerChildren = 0.1,
  delayChildren = 0,
): Variants => ({
  hidden: {},
  visible: { transition: { delayChildren, staggerChildren } },
});

/**
 * Typewriter animation, one line of text at a time.
 */
export const typewriter = (duration = 0.3): Variants => ({
  hidden: { clipPath: "inset(0% 100% 0% 0%)" },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration, ease: steps(24) },
  },
});
