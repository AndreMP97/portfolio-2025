// Types
import { TIconName } from "components/icon/types";

export const sectionKeys = {
  about: "about",
  contact: "contact",
  education: "education",
  experience: "experience",
  hero: "hero",
  projects: "projects",
  skills: "skills",
} as const;

export type TSectionKeys = keyof typeof sectionKeys;

export type TSection = {
  iconName?: TIconName;
  id: string;
  isFullWidth?: boolean;
  showInNavbar: boolean;
  showTitle: boolean;
  title: string;
};

// The sections are rendered in this order
export const sectionsConfig: Record<TSectionKeys, TSection> = {
  [sectionKeys.hero]: {
    id: sectionKeys.hero,
    showInNavbar: false,
    showTitle: false,
    title: "Hero",
  },
  [sectionKeys.experience]: {
    iconName: "IoBriefcase",
    id: sectionKeys.experience,
    showInNavbar: true,
    showTitle: true,
    title: "Experience",
  },
  [sectionKeys.skills]: {
    iconName: "IoHammer",
    id: sectionKeys.skills,
    showInNavbar: true,
    showTitle: true,
    title: "Skills",
  },
  [sectionKeys.projects]: {
    iconName: "IoCodeSlashOutline",
    id: sectionKeys.projects,
    showInNavbar: true,
    showTitle: true,
    title: "Projects",
  },
  [sectionKeys.about]: {
    iconName: "IoPerson",
    id: sectionKeys.about,
    showInNavbar: true,
    showTitle: true,
    title: "About",
  },
  [sectionKeys.education]: {
    iconName: "IoSchool",
    id: sectionKeys.education,
    showInNavbar: true,
    showTitle: true,
    title: "Education",
  },
  [sectionKeys.contact]: {
    iconName: "IoPaperPlane",
    id: sectionKeys.contact,
    isFullWidth: true,
    showInNavbar: true,
    showTitle: false,
    title: "Contact",
  },
} as const;
