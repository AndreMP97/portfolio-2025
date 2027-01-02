// Framer-motion
import { useMotionValueEvent, useScroll } from "framer-motion";

// React
import { useCallback, useEffect, useState } from "react";

// Config
import { sectionsConfig } from "config/sections";

// A section is active once its top crosses this part of the screen
const ACTIVE_LINE = 0.4;

// Distance from the edges of the page where the first and last sections win
const PAGE_TOP_OFFSET = 80;
const PAGE_BOTTOM_OFFSET = 4;

const navbarSectionIds = Object.values(sectionsConfig)
  .filter((section) => section.showInNavbar)
  .map(({ id }) => id);

const getActiveSection = (): string | undefined => {
  const { innerHeight, scrollY } = window;

  if (scrollY < PAGE_TOP_OFFSET) return undefined;

  if (
    innerHeight + scrollY >=
    document.documentElement.scrollHeight - PAGE_BOTTOM_OFFSET
  ) {
    return navbarSectionIds.at(-1);
  }

  return navbarSectionIds.findLast((id) => {
    const section = document.getElementById(id);

    return (
      section != null &&
      section.getBoundingClientRect().top < innerHeight * ACTIVE_LINE
    );
  });
};

/**
 * Returns the id of the navbar section that is being read.
 */
export const useActiveSection = () => {
  const [activeSection, setActiveSection] = useState<string>();
  const { scrollY } = useScroll();

  const handleChange = useCallback(
    () => setActiveSection(getActiveSection()),
    [],
  );

  // Framer-motion reads the page once per frame, before anything moves
  useMotionValueEvent(scrollY, "change", handleChange);

  useEffect(() => {
    handleChange();
    window.addEventListener("resize", handleChange);

    return () => window.removeEventListener("resize", handleChange);
  }, [handleChange]);

  return { activeSection };
};
