// Framer-motion
import { animate, useReducedMotion } from "framer-motion";

// React
import { useEffect } from "react";

const CLICKABLE_SELECTOR = "a, button";

// Part of a clickable element that bounces, when it isn't all of it
const TARGET_SELECTOR = ".click-target";

// The bounce moves about the same distance in small and big elements
const BOUNCE_DISTANCE = 16;
const MAX_BOUNCE = 0.2;

/**
 * Bounces every link and button of the page when they are clicked.
 */
export const useClickAnimation = () => {
  const shouldReduceMotion = useReducedMotion() === true;

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handleClick = ({ target }: MouseEvent) => {
      if (!(target instanceof Element)) return;

      const clickable = target.closest(CLICKABLE_SELECTOR);
      if (clickable == null) return;

      const element = clickable.querySelector(TARGET_SELECTOR) ?? clickable;
      const { width } = element.getBoundingClientRect();
      const bounce = Math.min(BOUNCE_DISTANCE / width, MAX_BOUNCE);

      animate(
        element,
        { scale: [1, 1 - bounce, 1 + bounce * 0.8, 1 - bounce * 0.25, 1] },
        { duration: 0.5, ease: "easeOut" },
      );
    };

    document.addEventListener("click", handleClick);

    return () => document.removeEventListener("click", handleClick);
  }, [shouldReduceMotion]);
};
