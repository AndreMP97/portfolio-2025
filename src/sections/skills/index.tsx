// Framer-motion
import { motion } from "framer-motion";

// Component
import { SkillCard } from "components/skillCard";

// Constants
import { skillsAnimations } from "./constants";

// Data
import { skillsData } from "data/skills";

// Hooks
import { useSectionInView } from "hooks/useSectionInView";

export const SkillsSection: React.FC = () => {
  const { ref, motionProps } = useSectionInView<HTMLUListElement>();

  return (
    <motion.ul
      ref={ref}
      variants={skillsAnimations.container}
      {...motionProps}
      className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4"
    >
      {skillsData.map(({ id, props }) => (
        <motion.li
          key={id}
          variants={skillsAnimations.card}
          className={props.isFeatured === true ? "col-span-2" : undefined}
        >
          <SkillCard {...props} />
        </motion.li>
      ))}
    </motion.ul>
  );
};
