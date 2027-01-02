// Framer-motion
import { useInView, useReducedMotion, useScroll } from "framer-motion";

// React
import { useRef } from "react";

// Constants
import { DOT_MARGIN, TIMELINE_OFFSET } from "./constants";

// Hooks
import { useSectionInView } from "hooks/useSectionInView";

export const useExperienceCard = () => {
  const { motionProps, ref } = useSectionInView<HTMLLIElement>();
  const shouldReduceMotion = useReducedMotion() === true;

  const dotRef = useRef<HTMLSpanElement>(null);
  const connectorRef = useRef<HTMLSpanElement>(null);

  // The connector fills while the page scrolls
  const { scrollYProgress } = useScroll({
    offset: TIMELINE_OFFSET,
    target: connectorRef,
  });

  // The dot stays lit after it leaves through the top of the screen
  const isDotReached = useInView(dotRef, { margin: DOT_MARGIN });

  return {
    connectorProgress: shouldReduceMotion ? 1 : scrollYProgress,
    connectorRef,
    dotRef,
    isDotLit: shouldReduceMotion || isDotReached,
    motionProps,
    ref,
  };
};
