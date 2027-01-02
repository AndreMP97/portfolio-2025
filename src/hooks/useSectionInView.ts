import { useInView, useReducedMotion } from "framer-motion";
import { useMemo, useRef, useState, RefObject } from "react";
import { useLoadingStore } from "stores/loadingStore";

export type TUseSectionInView = {
  /**
   * How much of the element should be in view before triggering animation
   * @default 0.15
   */
  amount?: number;

  /**
   * Whether animation should only trigger once
   * @default true
   */
  once?: boolean;
};

/**
 * Generic hook to trigger Framer Motion animation on scroll.
 *
 * Everything is visible from the start when the visitor asks for reduced
 * motion, and an element is revealed as soon as the keyboard focus enters it.
 */
export const useSectionInView = <T extends HTMLElement = HTMLDivElement>({
  amount = 0.15,
  once = true,
}: TUseSectionInView = {}): {
  isVisible: boolean;
  motionProps: {
    animate: string;
    initial: string | false;
    onFocus: () => void;
  };
  ref: RefObject<T | null>;
} => {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { amount, once });
  const [hasFocus, setHasFocus] = useState(false);

  const canAnimate = useLoadingStore((store) => store.canAnimate);
  const shouldReduceMotion = useReducedMotion() === true;

  const isVisible = shouldReduceMotion || (canAnimate && (inView || hasFocus));

  const motionProps = useMemo(
    () => ({
      animate: isVisible ? "visible" : "hidden",
      initial: shouldReduceMotion ? (false as const) : "hidden",
      onFocus: () => setHasFocus(true),
    }),
    [isVisible, shouldReduceMotion],
  );

  return { isVisible, motionProps, ref };
};
