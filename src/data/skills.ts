// nanoid
import { nanoid } from "nanoid/non-secure";

// Types
import { TSkillCardProps } from "components/skillCard";

type TSkillData = {
  id: string;
  props: TSkillCardProps;
};

// Helper to generate tags with ids
const generateTags = (tags: string[]) =>
  tags.map((tag) => ({ description: tag, id: nanoid() }));

const generateSkill = (props: TSkillCardProps): TSkillData => ({
  id: nanoid(),
  props,
});

export const skillsData: TSkillData[] = [
  generateSkill({
    iconName: "IoLogoReact",
    isFeatured: true,
    tags: generateTags(["Web apps", "Mobile apps", "Next.js"]),
    title: "React.js, React Native",
  }),
  generateSkill({
    iconName: "IoCodeSlashOutline",
    isFeatured: true,
    tags: generateTags(["Tailwind CSS", "Design systems"]),
    title: "HTML, CSS, TypeScript",
  }),
  generateSkill({
    description: "From phone to desktop",
    iconName: "IoPhonePortraitOutline",
    title: "Responsive Design",
  }),
  generateSkill({
    description: "Code reviews and workflow",
    iconName: "IoGitMergeOutline",
    title: "Git & Version Control",
  }),
  generateSkill({
    description: "Finding and fixing issues",
    iconName: "IoHammer",
    title: "DevTools & Debugging",
  }),
  generateSkill({
    description: "Speed and maintainability",
    iconName: "IoSpeedometer",
    title: "Optimization",
  }),
];
