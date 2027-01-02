// Framer-motion
import { useReducedMotion } from "framer-motion";

// React
import { useEffect, useState } from "react";

// Constants
import { FIRST_RESPONSE_DELAY, RESPONSE_INTERVAL } from "./constants";

/**
 * Counts the requests that were already answered since the panel opened.
 */
export const useNetworkPanel = (requestsCount: number, isActive: boolean) => {
  const shouldReduceMotion = useReducedMotion() === true;
  const [answeredCount, setAnsweredCount] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    const timers = Array.from({ length: requestsCount }, (_, index) =>
      setTimeout(
        () => setAnsweredCount(index + 1),
        FIRST_RESPONSE_DELAY + index * RESPONSE_INTERVAL,
      ),
    );

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      setAnsweredCount(0);
    };
  }, [isActive, requestsCount]);

  return {
    answeredCount: shouldReduceMotion ? requestsCount : answeredCount,
  };
};
