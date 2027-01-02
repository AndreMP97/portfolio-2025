// React
import { useEffect, useRef, useState } from "react";

// How long the result is shown
const RESULT_TIMER = 1800;

type TCopyResult = "copied" | "failed";

export const useCopyButton = (value: string) => {
  const timeoutRef = useRef<number | null>(null);
  const [result, setResult] = useState<TCopyResult>();

  const clearTimer = () => {
    if (timeoutRef.current != null) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => clearTimer, []);

  const showResult = (newResult: TCopyResult) => {
    clearTimer();
    setResult(newResult);
    timeoutRef.current = window.setTimeout(
      () => setResult(undefined),
      RESULT_TIMER,
    );
  };

  const handleCopy = () => {
    navigator.clipboard
      .writeText(value)
      .then(() => showResult("copied"))
      .catch(() => showResult("failed"));
  };

  return { handleCopy, result };
};
