// Framer-motion
import { Variants } from "framer-motion";

// Utils
import { fadeDown, fadeLeft, stagger } from "utils/animations";

interface INavbarAnimations {
  container: Variants;
  desktopLinkItem: Variants;
  desktopLinks: Variants;
  logo: Variants;
  mobileMenu: Variants;
  mobileMenuLinks: Variants;
  mobileMenuLinksItem: Variants;
  toggle: Variants;
}

export const navbarAnimations: INavbarAnimations = {
  container: stagger(0),
  desktopLinkItem: fadeDown(0.5, 16),
  desktopLinks: stagger(0.06, 0.14),
  // The logo shows up when the signature of the loader lands on it
  logo: {
    hidden: { opacity: 0 },
    visible: {
      color: ["#ffffff", "#64ffda", "#ffffff"],
      filter: [
        "drop-shadow(0 0 0px #64ffda00)",
        "drop-shadow(0 0 9px #64ffdaff)",
        "drop-shadow(0 0 0px #64ffda00)",
      ],
      opacity: 1,
      scale: [1, 1.16, 1],
      transition: {
        duration: 0.62,
        ease: "easeOut",
        opacity: { duration: 0 },
      },
      // The filter makes the logo blurry
      transitionEnd: { filter: "none" },
    },
  },
  mobileMenu: {
    exit: { transition: { duration: 0.22, ease: "easeIn" }, x: "100%" },
    hidden: { x: "100%" },
    visible: { transition: { duration: 0.3, ease: "easeOut" }, x: 0 },
  },
  mobileMenuLinks: stagger(0.05, 0.1),
  mobileMenuLinksItem: fadeLeft(0.4, 30),
  toggle: fadeDown(0.5, 16),
};
