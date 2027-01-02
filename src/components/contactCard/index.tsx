// Framer-motion
import { motion } from "framer-motion";

// Components
import { ButtonLink, TButtonLinkProps } from "components/buttonLink";
import { CopyButton } from "components/copyButton";

// Constants
import { contactCardAnimations } from "./constants";

// Hooks
import { useSectionInView } from "hooks/useSectionInView";

export type TContactCardProps = {
  /**
   * The contact card buttons
   */
  buttons?: TButtonLinkProps[];

  /**
   * The contact card description
   */
  description: string;

  /**
   * The contact card email
   */
  email: string;

  /**
   * The contact card title
   */
  title: string;
};

export const ContactCard: React.FC<TContactCardProps> = ({
  buttons,
  description,
  email,
  title,
}) => {
  const { ref, motionProps } = useSectionInView();

  return (
    <motion.div
      ref={ref}
      variants={contactCardAnimations.container}
      {...motionProps}
      className="border-charcoal-navy bg-midnight-navy border-y py-12 md:py-16"
    >
      <div className="container-layout grid items-center gap-7 md:grid-cols-[1fr_auto] md:gap-10">
        <motion.div
          variants={contactCardAnimations.content}
          className="min-w-0"
        >
          <motion.h2
            variants={contactCardAnimations.item}
            className="mb-3 text-[34px] leading-tight font-bold tracking-tight text-white md:text-[42px]"
          >
            {title}
          </motion.h2>

          <motion.p
            variants={contactCardAnimations.item}
            className="max-w-[32em] text-lg leading-[1.6]"
          >
            {description}
          </motion.p>

          <motion.div
            variants={contactCardAnimations.item}
            className="mt-3.5 flex flex-wrap items-center gap-1 md:gap-2"
          >
            <motion.a
              variants={contactCardAnimations.email}
              className="focus-ring bg-[linear-gradient(var(--color-aqua-mint),var(--color-aqua-mint))] bg-position-[0_100%] bg-no-repeat pb-1 text-lg font-semibold wrap-anywhere text-white md:text-[22px] lg:text-[26px]"
              href={`mailto:${email}`}
            >
              {email}
            </motion.a>
            <CopyButton label="Copy email address" value={email} />
          </motion.div>
        </motion.div>

        {buttons && (
          <motion.div
            variants={contactCardAnimations.buttons}
            className="grid gap-3 md:w-65"
          >
            {buttons.map((button) => (
              <motion.div
                key={button.id}
                variants={contactCardAnimations.button}
              >
                <ButtonLink {...button} className="w-full" />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
