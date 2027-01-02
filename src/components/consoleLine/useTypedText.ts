// Framer-motion
import { useReducedMotion } from "framer-motion";

// React
import { useEffect, useState } from "react";

// Timers
const TYPING_INTERVAL = 16;
const TYPING_STEP = 2;

/**
 * Returns the part of the text that was already typed.
 */
export const useTypedText = (text: string, isTyped: boolean) => {
  const shouldReduceMotion = useReducedMotion() === true;
  const shouldType = isTyped && !shouldReduceMotion;

  const [length, setLength] = useState(shouldType ? 0 : text.length);
  const isTyping = length < text.length;

  useEffect(() => {
    if (!isTyping) return;

    const timer = setTimeout(
      () => setLength((prev) => prev + TYPING_STEP),
      TYPING_INTERVAL,
    );

    return () => clearTimeout(timer);
  }, [isTyping, length]);

  return {
    isTyping,
    remainingText: text.slice(length),
    typedText: text.slice(0, length),
  };
};
