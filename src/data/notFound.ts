/* eslint-disable sort-keys */

// Config
import { sectionsConfig } from "config/sections";

// nanoid
import { nanoid } from "nanoid/non-secure";

// Types
import { TButtonLinkProps } from "components/buttonLink";
import { TConsolePanelProps } from "components/inspector/components/console";
import { TNetworkPanelProps } from "components/inspector/components/network";

type TNotFoundData = {
  button: TButtonLinkProps;
  code: string;
  console: TConsolePanelProps;
  description: string;
  network: Omit<TNetworkPanelProps, "isActive">;
  title: string;
};

const { hostname, pathname } = window.location;

export const notFoundData: TNotFoundData = {
  code: "404",
  title: "This page didn’t load.",
  description:
    "The link is broken or the page has moved. Everything else is working, so pick a request below or head home.",
  button: {
    href: "/",
    id: nanoid(),
    label: "Back to home",
    variant: "filled",
  },
  console: {
    welcomeLines: [
      {
        id: nanoid(),
        text: `GET ${pathname} 404 (Not Found)`,
        type: "error",
      },
      { id: nanoid(), text: "Have you tried the home page?", type: "output" },
    ],
  },
  network: {
    requests: [
      {
        id: nanoid(),
        name: pathname,
        detail: hostname,
        iconName: "IoClose",
        status: 404,
      },
      {
        id: nanoid(),
        name: "Home",
        detail: "/",
        action: "Open",
        href: "/",
        iconName: "IoHome",
      },
      {
        id: nanoid(),
        name: sectionsConfig.experience.title,
        detail: `/#${sectionsConfig.experience.id}`,
        action: "Open",
        href: `/#${sectionsConfig.experience.id}`,
        iconName: "IoBriefcase",
      },
      {
        id: nanoid(),
        name: sectionsConfig.contact.title,
        detail: `/#${sectionsConfig.contact.id}`,
        action: "Open",
        href: `/#${sectionsConfig.contact.id}`,
        iconName: "IoPaperPlane",
      },
    ],
    summary: "4 requests, 1 failed. Not your fault.",
  },
};
