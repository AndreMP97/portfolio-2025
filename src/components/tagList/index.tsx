// Framer-motion
import { motion } from "framer-motion";

// Components
import { Tag } from "components/tag";

// Constants
import { tagListAnimations } from "./constants";

export type TTagListProps = {
  /**
   * The tag list className.
   * @optional
   */
  className?: string;

  /**
   * The tags to display.
   */
  tags: {
    description: string;
    id: string;
  }[];
};

export const TagList: React.FC<TTagListProps> = ({ className = "", tags }) => {
  return (
    <motion.ul
      variants={tagListAnimations.container}
      className={`flex flex-wrap gap-2 ${className}`.trim()}
    >
      {tags.map(({ id, description }) => (
        <motion.li key={id} variants={tagListAnimations.tag}>
          <Tag description={description} />
        </motion.li>
      ))}
    </motion.ul>
  );
};
