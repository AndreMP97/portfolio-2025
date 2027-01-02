// Config
import { baseConfig } from "config/base";

// nanoid
import { nanoid } from "nanoid/non-secure";

// Types
import { TContactCardProps } from "components/contactCard";

export const contactData: TContactCardProps = {
  buttons: [
    {
      href: baseConfig.linkedin,
      id: nanoid(),
      isExternal: true,
      label: "LinkedIn",
      leftIcon: "IoLogoLinkedin",
    },
    {
      href: baseConfig.resume,
      id: nanoid(),
      label: "Resume (PDF)",
    },
  ],
  description:
    "I’m always open to discuss new projects, ideas or opportunities.",
  email: baseConfig.email,
  title: "Get in touch",
};
