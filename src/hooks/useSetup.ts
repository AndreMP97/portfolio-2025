// Framer-motion
import { useReducedMotion } from "framer-motion";

// React
import { useEffect, useMemo } from "react";

// Utils
import { setInitialScroll } from "utils/scroll";

// Zustand Store
import { useLoadingStore } from "stores/loadingStore";

// Timer
const LOADING_TIMER = 1700;

export const useSetup = () => {
  const mountKey = useMemo(() => Date.now(), []);
  const shouldReduceMotion = useReducedMotion() === true;

  useEffect(() => {
    const { setIsLoading, setIsPageReady, skipLoading } =
      useLoadingStore.getState();

    // The splash screen is only motion, so there is nothing to wait for
    if (shouldReduceMotion) {
      skipLoading();
      return;
    }

    let timer: number;

    // The splash screen only starts once the page below it is painted,
    // otherwise the browser is too busy and the signature skips frames
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        setIsPageReady(true);
        timer = window.setTimeout(() => setIsLoading(false), LOADING_TIMER);
      });
    });

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [shouldReduceMotion]);

  useEffect(() => {
    // The browser would go back to where the page was before the reload
    history.scrollRestoration = "manual";
    setInitialScroll();

    const restoreDefault = () => {
      history.scrollRestoration = "auto";
    };

    if (document.readyState === "complete") {
      restoreDefault();
      return;
    }

    window.addEventListener("load", restoreDefault, { once: true });
    return () => window.removeEventListener("load", restoreDefault);
  }, []);

  return { mountKey };
};
