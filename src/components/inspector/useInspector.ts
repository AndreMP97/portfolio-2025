// Framer-motion
import { useReducedMotion } from "framer-motion";

// React
import { KeyboardEvent, useId, useRef, useState } from "react";

// Hooks
import { useSectionInView } from "hooks/useSectionInView";

export const useInspector = (tabIds: string[], defaultTabId?: string) => {
  const { isVisible, motionProps, ref } = useSectionInView();
  const shouldReduceMotion = useReducedMotion() === true;

  const baseId = useId();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [activeTabId, setActiveTabId] = useState(defaultTabId ?? tabIds[0]);

  // The arrow keys go through the tabs, as in any tab list
  const handleKeyDown = (event: KeyboardEvent) => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (direction == null) return;

    const nextIndex =
      (tabIds.indexOf(activeTabId) + direction + tabIds.length) % tabIds.length;
    const nextTabId = tabIds[nextIndex];

    setActiveTabId(nextTabId);
    tabRefs.current[nextTabId]?.focus();
  };

  return {
    activeTabId,
    baseId,
    handleKeyDown,
    isVisible,
    motionProps,
    ref,
    setActiveTabId,
    shouldReduceMotion,
    tabRefs,
  };
};
