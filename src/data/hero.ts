/* eslint-disable sort-keys */

// Config
import { baseConfig } from "config/base";

// nanoid
import { nanoid } from "nanoid/non-secure";

// Types
import { THeroCardProps } from "components/heroCard";

export const heroData: THeroCardProps = {
  eyebrow: baseConfig.name,
  title: "Senior front-end developer for web and mobile, in React.",
  description:
    "I lead a squad of 5 at ITSector, building a React Native app and a React web app. Before that I helped move CustoJusto’s main platform to Next.js.",
  buttons: [
    {
      href: "#experience",
      id: nanoid(),
      label: "See my work",
      variant: "filled",
    },
    {
      href: "#contact",
      id: nanoid(),
      label: "Get in touch",
    },
  ],
  facts: [
    { id: nanoid(), label: "Now", value: "Squad leader at ITSector" },
    {
      id: nanoid(),
      label: "Works with",
      value: "React, React Native, TypeScript",
    },
    { id: nanoid(), label: "Based in", value: "Portugal" },
  ],
};
