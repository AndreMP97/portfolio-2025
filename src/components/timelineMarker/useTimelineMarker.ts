// Framer-motion
import {
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

// React
import { useRef } from "react";

// Constants
import { DOT_MARGIN, TIMELINE_OFFSET, timelineSpring } from "./constants";

export const useTimelineMarker = () => {
  const shouldReduceMotion = useReducedMotion() === true;

  const dotRef = useRef<HTMLSpanElement>(null);
  const connectorRef = useRef<HTMLSpanElement>(null);

  // The connector fills while the page scrolls
  const { scrollYProgress } = useScroll({
    offset: TIMELINE_OFFSET,
    target: connectorRef,
  });
  const connectorProgress = useSpring(scrollYProgress, timelineSpring);

  // The dot stays lit after it leaves through the top of the screen
  const isDotReached = useInView(dotRef, { margin: DOT_MARGIN });

  return {
    connectorProgress: shouldReduceMotion ? 1 : connectorProgress,
    connectorRef,
    dotRef,
    isDotLit: shouldReduceMotion || isDotReached,
  };
};
