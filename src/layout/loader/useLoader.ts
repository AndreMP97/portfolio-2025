// Framer-motion
import { TargetAndTransition, useReducedMotion } from "framer-motion";

// React
import { useEffect, useMemo, useRef, useState } from "react";

// Config
import { navbarLogoId } from "config/navbar";

// Provider context
import { useBreakpointContext } from "providers/breakpointProvider";

// Utils
import { getFlight } from "./flight";

// Zustand Store
import { useLoadingStore } from "stores/loadingStore";

export const useLoader = () => {
  const { isTablet } = useBreakpointContext();
  const shouldReduceMotion = useReducedMotion() === true;

  const hasLogoLanded = useLoadingStore((store) => store.hasLogoLanded);
  const isLoading = useLoadingStore((store) => store.isLoading);
  const isPageReady = useLoadingStore((store) => store.isPageReady);
  const setHasLogoLanded = useLoadingStore((store) => store.setHasLogoLanded);

  const signatureRef = useRef<HTMLDivElement>(null);
  const [flight, setFlight] = useState<TargetAndTransition>();

  const leftPanelAnimate = useMemo(() => {
    if (!isLoading) return isTablet ? "slideUp" : "slideLeft";
    return isTablet ? "hiddenUp" : "hiddenLeft";
  }, [isLoading, isTablet]);

  const leftPanelClass = useMemo(
    () =>
      isTablet
        ? "bg-midnight-navy absolute top-0 left-0 w-full h-1/2"
        : "bg-midnight-navy absolute top-0 left-0 h-full w-1/2",
    [isTablet],
  );

  const rightPanelAnimate = useMemo(() => {
    if (!isLoading) return isTablet ? "slideDown" : "slideRight";
    return isTablet ? "hiddenDown" : "hiddenRight";
  }, [isLoading, isTablet]);

  const rightPanelClass = useMemo(
    () =>
      isTablet
        ? "bg-midnight-navy absolute bottom-0 left-0 w-full h-1/2"
        : "bg-midnight-navy absolute top-0 left-1/2 h-full w-1/2",
    [isTablet],
  );

  const seamClasses = useMemo(
    () =>
      isTablet
        ? [
            "left-0 top-1/2 h-0.5 w-[calc(50%-125px)] -mt-px origin-right",
            "right-0 top-1/2 h-0.5 w-[calc(50%-125px)] -mt-px origin-left",
          ]
        : [
            "top-0 left-1/2 w-0.5 h-[calc(50%-90px)] -ml-px origin-bottom",
            "bottom-0 left-1/2 w-0.5 h-[calc(50%-90px)] -ml-px origin-top",
          ],
    [isTablet],
  );

  const seamAnimate = useMemo(() => {
    if (!isLoading) return "leave";
    return isPageReady ? "visible" : "hidden";
  }, [isLoading, isPageReady]);

  // When loading ends, the signature flies to the navbar logo
  useEffect(() => {
    if (isLoading) return;

    const logo = document.getElementById(navbarLogoId);

    if (signatureRef.current != null && logo != null) {
      setFlight(getFlight(signatureRef.current, logo));
    } else {
      setHasLogoLanded(true);
    }
  }, [isLoading, setHasLogoLanded]);

  return {
    flight,
    handleFlightComplete: () => setHasLogoLanded(true),
    hideLoader: hasLogoLanded || shouldReduceMotion,
    isPageReady,
    leftPanelAnimate,
    leftPanelClass,
    rightPanelAnimate,
    rightPanelClass,
    seamAnimate,
    seamClasses,
    signatureRef,
  };
};
