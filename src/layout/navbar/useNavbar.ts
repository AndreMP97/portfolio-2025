// Framer-motion
import { useReducedMotion } from "framer-motion";

// React
import { useCallback, useMemo, useState } from "react";

// Hooks
import { useActiveSection } from "hooks/useActiveSection";
import { useLoadingAnimation } from "hooks/useLoadingAnimation";

// Zustand Store
import { useLoadingStore } from "stores/loadingStore";

export const useNavbar = () => {
  const { activeSection } = useActiveSection();
  const { motionProps } = useLoadingAnimation();

  const hasLogoLanded = useLoadingStore((store) => store.hasLogoLanded);
  const shouldReduceMotion = useReducedMotion() === true;

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  const logoMotionProps = useMemo(
    () => ({
      animate: hasLogoLanded || shouldReduceMotion ? "visible" : "hidden",
      initial: shouldReduceMotion ? (false as const) : "hidden",
    }),
    [hasLogoLanded, shouldReduceMotion],
  );

  return {
    activeSection,
    closeMobileMenu,
    isMobileMenuOpen,
    logoMotionProps,
    motionProps,
    toggleMobileMenu,
  };
};
