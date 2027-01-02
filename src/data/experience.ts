/* eslint-disable sort-keys */

// nanoid
import { nanoid } from "nanoid/non-secure";

// Types
import { TExperienceCardProps } from "components/experienceCard";

type TExperienceData = {
  id: string;
  props: TExperienceCardProps;
};

// Helper to generate bullet points with ids
const generateBulletPoints = (points: string[]) =>
  points.map((point) => ({ id: nanoid(), bulletPoint: point }));

// Helper to generate tags with ids
const generateTags = (tags: string[]) =>
  tags.map((tag) => ({ id: nanoid(), description: tag }));

// Helper to generate experience card with id
const generateExperience = (props: TExperienceCardProps): TExperienceData => ({
  id: nanoid(),
  props,
});

export const experienceData: TExperienceData[] = [
  generateExperience({
    href: "https://www.itsector.com/en/",
    position: "Senior Front-end Developer",
    company: "ITSector",
    startDate: "Dec 2025",
    endDate: "Present",
    badge: "Squad leader",
    isCurrent: true,
    bulletPoints: generateBulletPoints([
      "Lead a squad of 5, including me, since March 2026",
      "Played a critical role in driving AI adoption on the project, researching and implementing AI skills that cover everything from feature structure to code patterns",
      "Added helper skills such as code review and planning from a user story, now used by everyone on the team",
      "Develop the project’s React Native app and React web app",
      "Maintain the project’s design system",
    ]),
    tags: generateTags([
      "Leadership",
      "AI adoption",
      "React Native",
      "React.js",
      "Design systems",
    ]),
  }),
  generateExperience({
    href: "https://www.itsector.com/en/",
    position: "Front-end Developer",
    company: "ITSector",
    startDate: "Jun 2024",
    endDate: "Dec 2025",
    bulletPoints: generateBulletPoints([
      "Contributed to a project spanning a design system, a web app and a mobile app",
      "Developed and maintained the design system, including code reviews and workflow management",
      "Built features for the React web app and the React Native app, moving between them as the team needed",
    ]),
    tags: generateTags(["Design systems", "React.js", "React Native"]),
  }),
  generateExperience({
    href: "https://www.custojusto.pt",
    position: "From intern to junior",
    company: "CustoJusto",
    startDate: "Mar 2023",
    endDate: "Jun 2024",
    roles: [
      {
        id: nanoid(),
        position: "Junior Front-end Developer",
        startDate: "Dec 2023",
        endDate: "Jun 2024",
      },
      {
        id: nanoid(),
        position: "Intern Front-end Developer",
        startDate: "Mar 2023",
        endDate: "Dec 2023",
      },
    ],
    bulletPoints: generateBulletPoints([
      "Migrated main platform to Next.js to improve performance and maintainability",
      "Developed optimization features to enhance platform speed and user experience",
      "Introduced Tailwind CSS for a modern, scalable redesign",
    ]),
    tags: generateTags(["Next.js", "Tailwind CSS"]),
  }),
];
