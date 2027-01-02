// Framer-motion
import { motion } from "framer-motion";

// Constants
import { aboutParagraphAnimations } from "./constants";

// Hooks
import { useSectionInView } from "hooks/useSectionInView";

export type TAboutParagraphProps = {
  /**
   * The paragraph to render.
   */
  paragraph: string;
};

export const AboutParagraph: React.FC<TAboutParagraphProps> = ({
  paragraph,
}) => {
  const { ref, motionProps } = useSectionInView<HTMLParagraphElement>();

  return (
    <motion.p
      ref={ref}
      variants={aboutParagraphAnimations.paragraph}
      {...motionProps}
      className="text-lg leading-[1.6] md:text-[19px]"
    >
      {paragraph}
    </motion.p>
  );
};
