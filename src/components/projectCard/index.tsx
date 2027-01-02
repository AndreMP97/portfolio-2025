// Framer-motion
import { motion } from "framer-motion";

// Components
import { ButtonLink } from "components/buttonLink";
import { Tag } from "components/tag";

// Constants
import { projectCardAnimations } from "./constants";

// Hooks
import { useProjectCard } from "./useProjectCard";

export type TProjectCardProps = {
  /**
   * The project card description
   */
  description: string;

  /**
   * The project card image
   */
  image: string;

  /**
   * The project card image alternative text
   */
  imageAlt: string;

  /**
   * The project card link
   */
  link: {
    href: string;
    label: string;
  };

  /**
   * The project card tags
   */
  tags: {
    description: string;
    id: string;
  }[];

  /**
   * The project card title
   */
  title: string;
};

export const ProjectCard: React.FC<TProjectCardProps> = ({
  description,
  image,
  imageAlt,
  link,
  tags,
  title,
}) => {
  const {
    handlePointerLeave,
    handlePointerMove,
    light,
    motionProps,
    ref,
    rotateX,
    rotateY,
  } = useProjectCard();

  return (
    <motion.li
      ref={ref}
      variants={projectCardAnimations.container}
      {...motionProps}
    >
      <motion.article
        onPointerLeave={handlePointerLeave}
        onPointerMove={handlePointerMove}
        style={{ rotateX, rotateY, transformPerspective: 1100 }}
        className="group border-charcoal-navy bg-midnight-navy hover:border-aqua-mint focus-within:border-aqua-mint relative flex h-full flex-col overflow-hidden rounded-2xl border transition-[border-color,box-shadow,translate] duration-350 ease-out hover:shadow-[0_24px_44px_#0007,0_0_34px_#64ffda1f] motion-safe:focus-within:-translate-y-2 motion-safe:hover:-translate-y-2"
      >
        <motion.div
          variants={projectCardAnimations.image}
          className="overflow-hidden"
        >
          <img
            className="aspect-video w-full object-cover transition-[scale] duration-800 ease-out motion-safe:group-focus-within:scale-108 motion-safe:group-hover:scale-108"
            src={image}
            alt={imageAlt}
          />
        </motion.div>

        <div className="flex flex-1 flex-col p-5 md:p-6.5">
          <h3 className="group-hover:text-aqua-mint mb-2.5 text-2xl leading-tight font-bold tracking-tight text-white transition-colors duration-300">
            {title}
          </h3>
          <p className="text-[17px] leading-[1.6]">{description}</p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {tags.map(({ id, description }, index) => (
              <li
                key={id}
                className="ease-spring transition-[translate] duration-350 motion-safe:group-hover:-translate-y-[3px]"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <Tag description={description} />
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-5.5">
            <ButtonLink
              className="group-hover:bg-aqua-mint group-hover:text-navy-blue font-semibold [&_svg]:transition-[translate] motion-safe:group-hover:[&_svg]:translate-x-[3px] motion-safe:group-hover:[&_svg]:-translate-y-[3px]"
              href={link.href}
              id={link.label}
              isExternal
              label={link.label}
              rightIcon="IoArrowUpRight"
              size="sm"
            />
          </div>
        </div>

        {/* Light that follows the mouse */}
        <motion.span
          aria-hidden="true"
          style={{ background: light }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </motion.article>
    </motion.li>
  );
};
