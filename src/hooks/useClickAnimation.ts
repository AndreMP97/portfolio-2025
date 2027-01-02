// Framer-motion
import { animate, Transition, useReducedMotion } from "framer-motion";

// React
import { MouseEvent } from "react";

// Presses the element and lets it bounce back
const bounceKeyframes = { scale: [1, 0.8, 1.16, 0.95, 1] };
const bounceTransition: Transition = { duration: 0.5, ease: "easeOut" };

/**
 * Generic hook to bounce the first child of a link when it's clicked.
 *
 * The link itself stays still, so what is positioned inside it doesn't move.
 */
export const useClickAnimation = () => {
  const shouldReduceMotion = useReducedMotion() === true;

  const animateClick = (event: MouseEvent<HTMLElement>) => {
    const { firstElementChild } = event.currentTarget;

    if (shouldReduceMotion || firstElementChild == null) return;

    animate(firstElementChild, bounceKeyframes, bounceTransition);
  };

  return { animateClick };
};
