// Config
import { baseConfig } from "./base";

// nanoid
import { nanoid } from "nanoid/non-secure";

export type TFooterLink = {
  /**
   * The link href.
   */
  href: string;

  /**
   * The link id.
   */
  id: string;

  /**
   * Whether the link opens another website.
   * @optional
   */
  isExternal?: boolean;

  /**
   * The link label.
   */
  label: string;
};

export type TFooterConfig = {
  /**
   * The links to display in the footer.
   */
  links: TFooterLink[];

  /**
   * The name to display in the footer,
   */
  name: string;
};

export const footerConfig: TFooterConfig = {
  links: [
    {
      href: baseConfig.github,
      id: nanoid(),
      isExternal: true,
      label: "GitHub",
    },
    {
      href: baseConfig.linkedin,
      id: nanoid(),
      isExternal: true,
      label: "LinkedIn",
    },
    { href: "#", id: nanoid(), label: "Back to top" },
  ],
  name: baseConfig.name,
};
