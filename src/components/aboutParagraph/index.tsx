// Framer-motion
import { motion } from "framer-motion";

// Constants
import { aboutParagraphAnimations } from "./constants";

// Hooks
import { useSectionInView } from "hooks/useSectionInView";

export type TAboutParagraphProps = {
  /**
   * The part of the paragraph to highlight.
   * @optional
   */
  highlight?: string;

  /**
   * The paragraph to render.
   */
  paragraph: string;
};

export const AboutParagraph: React.FC<TAboutParagraphProps> = ({
  highlight,
  paragraph,
}) => {
  const { ref, motionProps } = useSectionInView<HTMLParagraphElement>();

  const [start, end] =
    highlight != null ? paragraph.split(highlight) : [paragraph];

  return (
    <motion.p
      ref={ref}
      variants={aboutParagraphAnimations.paragraph}
      {...motionProps}
      className="text-lg leading-[1.6] md:text-[19px]"
    >
      {start}
      {highlight != null && (
        <motion.mark
          variants={aboutParagraphAnimations.highlight}
          className="bg-transparent bg-[linear-gradient(transparent_62%,#64ffda40_62%)] bg-no-repeat text-white"
        >
          {highlight}
        </motion.mark>
      )}
      {end}
    </motion.p>
  );
};
