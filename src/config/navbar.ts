// Config
import { baseConfig } from "./base";
import { sectionsConfig, TSection } from "./sections";

// nanoid
import { nanoid } from "nanoid/non-secure";

// Types
import { TButtonLinkProps } from "components/buttonLink";
import { TLogoLinkProps } from "components/logoLink";

export type TNavbarConfig = {
  /**
   * The navbar logo props.
   */
  logoProps: TLogoLinkProps;

  /**
   * The navbar links.
   */
  navLinks: TSection[];

  /**
   * The resume button, which is always in the navbar.
   */
  resumeButton: TButtonLinkProps;

  /**
   * The social buttons, which are only in the mobile menu.
   */
  socialButtons: TButtonLinkProps[];
};

export const navbarConfig: TNavbarConfig = {
  logoProps: {
    ariaLabel: "André Pacheco, back to top",
    href: "#",
  },
  navLinks: Object.values(sectionsConfig).filter(
    (section) => section.showInNavbar,
  ),
  resumeButton: {
    href: baseConfig.resume,
    id: nanoid(),
    label: "Resume",
  },
  socialButtons: [
    {
      href: baseConfig.linkedin,
      id: nanoid(),
      isExternal: true,
      isIconOnly: true,
      label: "LinkedIn",
      leftIcon: "IoLogoLinkedin",
    },
    {
      href: baseConfig.github,
      id: nanoid(),
      isExternal: true,
      isIconOnly: true,
      label: "GitHub",
      leftIcon: "IoLogoGithub",
    },
  ],
};

/**
 * The id of the logo, where the signature of the loader lands.
 */
export const navbarLogoId = "navbar-logo";
