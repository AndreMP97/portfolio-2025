// Assets
import Photo from "assets/photo.webp";

// Components
import { ButtonLink, TButtonLinkProps } from "components/buttonLink";

// Constants
import { heroCardAnimations } from "./constants";

// Framer-motion
import { motion } from "framer-motion";

// Hooks
import { useSectionInView } from "hooks/useSectionInView";

// React
import { Fragment } from "react";

export type THeroCardProps = {
  /**
   * The hero card buttons.
   * @optional
   */
  buttons?: TButtonLinkProps[];

  /**
   * The hero card description.
   */
  description: string;

  /**
   * The text above the title.
   */
  eyebrow: string;

  /**
   * The hero card facts.
   */
  facts: {
    id: string;
    label: string;
    value: string;
  }[];

  /**
   * The hero card title.
   */
  title: string;
};

export const HeroCard: React.FC<THeroCardProps> = ({
  buttons,
  description,
  eyebrow,
  facts,
  title,
}) => {
  const { ref, motionProps } = useSectionInView();

  return (
    <motion.div
      ref={ref}
      variants={heroCardAnimations.container}
      {...motionProps}
    >
      <div className="flex flex-col items-center gap-4 pt-7 pb-8 text-center md:flex-row md:gap-18 md:pt-20 md:pb-16 md:text-left">
        <motion.div
          variants={heroCardAnimations.textContainer}
          className="order-2 flex flex-1 flex-col md:order-1"
        >
          <motion.p
            variants={heroCardAnimations.item}
            className="text-aqua-mint mb-2 text-lg font-medium md:mb-4 md:text-xl"
          >
            {eyebrow}
          </motion.p>

          {/* The title rises word by word */}
          <motion.h1
            variants={heroCardAnimations.title}
            className="text-[35px] leading-[1.06] font-bold tracking-tight text-balance text-white md:text-5xl lg:text-[58px]"
          >
            {title.split(" ").map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <motion.span
                  variants={heroCardAnimations.word}
                  className="inline-block"
                >
                  {word}
                </motion.span>{" "}
              </Fragment>
            ))}
          </motion.h1>

          <motion.p
            variants={heroCardAnimations.item}
            className="mt-3.5 mb-5.5 max-w-[36em] text-lg leading-[1.6] md:mt-5.5 md:mb-8 md:text-xl md:leading-[1.6]"
          >
            {description}
          </motion.p>

          {!!buttons && (
            <motion.div
              variants={heroCardAnimations.item}
              className="flex flex-wrap gap-3"
            >
              {buttons.map((button) => (
                <ButtonLink
                  key={button.id}
                  {...button}
                  className="flex-[1_1_140px] md:flex-none"
                />
              ))}
            </motion.div>
          )}
        </motion.div>

        <motion.div
          variants={heroCardAnimations.image}
          className="order-1 shrink-0 md:order-2"
        >
          <img
            className="border-aqua-mint motion-safe:hover:animate-ring-pulse aspect-square w-32 rounded-full border-2 object-cover transition-[scale] duration-200 motion-safe:hover:scale-105 md:w-48"
            src={Photo}
            alt="Portrait of André Pacheco"
          />
        </motion.div>
      </div>

      <motion.dl
        variants={heroCardAnimations.facts}
        className="border-charcoal-navy divide-charcoal-navy grid divide-y border-y md:grid-cols-3 md:divide-x md:divide-y-0"
      >
        {facts.map(({ id, label, value }) => (
          <motion.div
            key={id}
            variants={heroCardAnimations.fact}
            className="grid grid-cols-[92px_1fr] items-baseline py-3.5 md:block md:px-6 md:py-5.5 md:first:pl-0"
          >
            <dt className="text-misty-blue text-[15px]">{label}</dt>
            <dd className="text-base font-semibold text-white md:text-[17px]">
              {value}
            </dd>
          </motion.div>
        ))}
      </motion.dl>
    </motion.div>
  );
};
