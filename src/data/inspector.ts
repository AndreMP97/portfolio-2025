/* eslint-disable sort-keys */

// Config
import { baseConfig } from "config/base";
import { sectionKeys } from "config/sections";

// nanoid
import { nanoid } from "nanoid/non-secure";

// Types
import { TConsolePanelProps } from "components/inspector/components/console";
import { TElementsPanelProps } from "components/inspector/components/elements";
import { TNetworkPanelProps } from "components/inspector/components/network";

type TInspectorData = {
  console: TConsolePanelProps;
  elements: TElementsPanelProps;
  network: Omit<TNetworkPanelProps, "isActive">;
};

export const inspectorData: TInspectorData = {
  elements: {
    element: {
      tag: "developer",
      attributes: [
        { name: "name", value: "André" },
        { name: "from", value: "Portugal" },
      ],
    },
    children: [
      {
        id: nanoid(),
        tag: "start",
        attributes: [{ name: "with", value: "inspect element" }],
        isHighlighted: true,
      },
      {
        id: nanoid(),
        tag: "study",
        attributes: [{ name: "at", value: "ISEP" }],
      },
      {
        id: nanoid(),
        tag: "now",
        attributes: [
          { name: "at", value: "ITSector" },
          { name: "leading", value: "squad of 5" },
        ],
      },
      {
        id: nanoid(),
        tag: "next",
        attributes: [{ name: "learn", value: "always" }],
      },
    ],
  },
  console: {
    welcomeLines: [
      { id: nanoid(), text: "Hello! You found the console.", type: "message" },
      {
        id: nanoid(),
        text: "Pick a command, or type your own.",
        type: "output",
      },
    ],
    commands: [
      {
        name: "whoami",
        output: "André Pacheco, senior front-end developer from Portugal",
        isSuggested: true,
      },
      {
        name: "now",
        output:
          "Leading a squad of 5 at ITSector since March 2026, building a React Native app and a React web app",
        isSuggested: true,
      },
      {
        name: "stack",
        output:
          '["React.js", "React Native", "TypeScript", "Next.js", "Tailwind CSS"]',
      },
      {
        name: "ai",
        output:
          "Skills for feature structure, code patterns, code review and planning from a user story, used by the whole team",
        isSuggested: true,
      },
      {
        name: "origin",
        output: "Right click, Inspect. It all started there.",
        isSuggested: true,
      },
      {
        name: "projects",
        output: "→ #projects",
        sectionId: sectionKeys.projects,
      },
      {
        name: "contact",
        output: "→ #contact",
        sectionId: sectionKeys.contact,
      },
    ],
  },
  network: {
    requests: [
      {
        id: nanoid(),
        name: "LinkedIn",
        detail: "in/andrempacheco97",
        action: "Connect",
        href: baseConfig.linkedin,
        iconName: "IoLogoLinkedin",
        isExternal: true,
      },
      {
        id: nanoid(),
        name: "GitHub",
        detail: "AndreMP97",
        action: "See code",
        href: baseConfig.github,
        iconName: "IoLogoGithub",
        isExternal: true,
      },
      {
        id: nanoid(),
        name: "Email",
        detail: baseConfig.email,
        action: "Write",
        href: `mailto:${baseConfig.email}`,
        iconName: "IoPaperPlane",
      },
      {
        id: nanoid(),
        name: "Resume",
        detail: "PDF",
        action: "Open",
        href: baseConfig.resume,
        iconName: "IoDocumentTextOutline",
      },
    ],
    summary: "4 requests, 0 failed. Let’s connect!",
  },
};
