// React
import { useEffect } from "react";

// Hooks
import { useLoadingAnimation } from "hooks/useLoadingAnimation";

// Zustand Store
import { useLoadingStore } from "stores/loadingStore";

export const useNotFoundPage = () => {
  const { motionProps } = useLoadingAnimation();

  // This page has no splash screen
  useEffect(() => {
    useLoadingStore.getState().skipLoading();
  }, []);

  return { motionProps };
};
