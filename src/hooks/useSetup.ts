// Framer-motion
import { useReducedMotion } from "framer-motion";

// React
import { useEffect, useMemo } from "react";

// Zustand Store
import { useLoadingStore } from "stores/loadingStore";

// Timer
const LOADING_TIMER = 1700;

export const useSetup = () => {
  const mountKey = useMemo(() => Date.now(), []);
  const shouldReduceMotion = useReducedMotion() === true;

  useEffect(() => {
    const { setIsLoading, skipLoading } = useLoadingStore.getState();

    // The splash screen is only motion, so there is nothing to wait for
    if (shouldReduceMotion) {
      skipLoading();
      return;
    }

    const timer = setTimeout(() => setIsLoading(false), LOADING_TIMER);
    return () => clearTimeout(timer);
  }, [shouldReduceMotion]);

  // The sections don't exist yet when the browser looks for the hash
  useEffect(() => {
    const { hash } = window.location;

    if (hash.length > 1) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  return { mountKey };
};
