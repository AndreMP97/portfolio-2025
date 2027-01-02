// Framer-motion
import { motion } from "framer-motion";
import { sectionAnimations } from "./constants";
import { useSectionInView } from "hooks/useSectionInView";

export type TSectionLayoutProps = {
  /**
   * Content to be displayed inside the section.
   */
  children: React.ReactNode;

  /**
   * The section id.
   */
  id: string;

  /**
   * Whether the content goes from edge to edge of the screen.
   * @default false
   */
  isFullWidth?: boolean;

  /**
   * The section title.
   * @optional
   */
  title?: string;
};

export const SectionLayout: React.FC<TSectionLayoutProps> = ({
  id,
  isFullWidth = false,
  title,
  children,
}) => {
  const { ref, motionProps } = useSectionInView<HTMLHeadingElement>();

  return (
    <section
      className={`flex flex-col gap-6 ${isFullWidth ? "" : "container-layout"}`.trim()}
      id={id}
    >
      {title != null && (
        <motion.h2
          ref={ref}
          {...motionProps}
          className="text-3xl leading-tight font-bold tracking-tight text-white md:text-[2rem]"
        >
          {/* The clipped text has no area, so the heading is what's observed */}
          <motion.span
            variants={sectionAnimations.title}
            className="inline-block"
          >
            {title}
          </motion.span>
        </motion.h2>
      )}
      {children}
    </section>
  );
};
