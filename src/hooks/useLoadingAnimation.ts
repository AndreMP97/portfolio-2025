// Framer-motion
import { useReducedMotion } from "framer-motion";

// React
import { useMemo } from "react";

// Zustand Store
import { useLoadingStore } from "stores/loadingStore";

/**
 * Generic hook to trigger Framer Motion animation once the loading ends.
 */
export const useLoadingAnimation = () => {
  const canAnimate = useLoadingStore((store) => store.canAnimate);
  const shouldReduceMotion = useReducedMotion() === true;

  const motionProps = useMemo(
    () => ({
      animate: canAnimate || shouldReduceMotion ? "visible" : "hidden",
      initial: shouldReduceMotion ? (false as const) : "hidden",
    }),
    [canAnimate, shouldReduceMotion],
  );

  return { motionProps };
};
