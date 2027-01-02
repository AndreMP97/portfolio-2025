// Framer-motion
import { motion } from "framer-motion";

// Components
import { ExternalLink } from "components/externalLink";
import { IconTile } from "components/iconTile";
import { TagList } from "components/tagList";

// Constants
import { experienceCardAnimations } from "./constants";

// Hooks
import { useIconAnimation } from "hooks/useIconAnimation";
import { useExperienceCard } from "./useExperienceCard";

export type TExperienceCardProps = {
  /**
   * The experience card badge
   * @optional
   */
  badge?: string;

  /**
   * The experience card bullet points
   */
  bulletPoints: {
    bulletPoint: string;
    id: string;
  }[];

  /**
   * The experience card company
   */
  company: string;

  /**
   * The experience card end date
   */
  endDate: string;

  /**
   * The experience card company href
   */
  href: string;

  /**
   * Whether it's the current position
   * @default false
   */
  isCurrent?: boolean;

  /**
   * The experience card position, or a summary of the roles
   */
  position: string;

  /**
   * The roles in the same company, from the newest to the oldest.
   * The company becomes the title of the card.
   * @optional
   */
  roles?: {
    endDate: string;
    id: string;
    position: string;
    startDate: string;
  }[];

  /**
   * The experience card start date
   */
  startDate: string;

  /**
   * The experience card tags
   */
  tags: {
    description: string;
    id: string;
  }[];
};

export const ExperienceCard: React.FC<TExperienceCardProps> = ({
  badge,
  bulletPoints,
  company,
  endDate,
  href,
  isCurrent = false,
  position,
  roles,
  startDate,
  tags,
}) => {
  const {
    connectorProgress,
    connectorRef,
    dotRef,
    isDotLit,
    motionProps,
    ref,
  } = useExperienceCard();
  const { animateIcon } = useIconAnimation("IoBriefcase");

  const companyLink = (
    <ExternalLink
      className={roles ? "" : "font-medium"}
      href={href}
      label={company}
    />
  );

  return (
    <motion.li
      ref={ref}
      variants={experienceCardAnimations.container}
      {...motionProps}
      className="group/item relative pb-7 pl-7.5 last:pb-0 md:grid md:grid-cols-[190px_1fr] md:gap-14 md:pl-0"
    >
      {/* Timeline connector, from the middle of this dot to the next one */}
      <span
        ref={connectorRef}
        aria-hidden="true"
        className="bg-aqua-mint/20 absolute top-[13px] left-[7px] h-full w-0.5 group-last/item:hidden md:top-[49px] md:left-[213px]"
      >
        <motion.span
          style={{ scaleY: connectorProgress }}
          className="bg-aqua-mint block h-full origin-top shadow-[0_0_10px_#64ffda99]"
        />
      </span>

      {/* Timeline dot */}
      <motion.span
        ref={dotRef}
        aria-hidden="true"
        animate={{ scale: isDotLit ? [1, 1.5, 1] : 1 }}
        transition={{ duration: 0.5 }}
        className={`absolute top-[5px] left-0 h-4 w-4 rounded-full border-2 transition-[background-color,border-color,box-shadow] duration-300 md:top-[41px] md:left-[206px] ${isDotLit ? "border-aqua-mint" : "border-aqua-mint/60"} ${isCurrent ? "bg-aqua-mint shadow-[0_0_0_6px_#64ffda26]" : "bg-navy-blue group-hover/item:bg-aqua-mint group-hover/item:shadow-[0_0_0_6px_#64ffda26]"}`}
      >
        {isDotLit && (
          <span className="bg-aqua-mint absolute inset-[3px] rounded-full" />
        )}
      </motion.span>

      <motion.p
        variants={experienceCardAnimations.date}
        className={`mb-2.5 text-base leading-[26px] md:mb-0 md:text-right md:text-[17px] md:leading-[98px] ${isCurrent ? "text-aqua-mint font-semibold" : "text-misty-blue"}`}
      >
        {startDate} - {endDate}
      </motion.p>

      <motion.article
        onPointerEnter={animateIcon}
        variants={experienceCardAnimations.card}
        className={`group border-l-aqua-mint bg-midnight-navy hover:border-aqua-mint before:bg-aqua-mint/33 group-hover/item:before:bg-aqua-mint relative rounded-[10px] border border-l-2 p-4.5 shadow-[0_10px_18px_#0003] transition-colors duration-300 before:absolute before:top-[47px] before:right-full before:mr-0.5 before:hidden before:h-0.5 before:w-5.5 before:transition-colors md:px-7 md:py-6 md:before:block ${isCurrent ? "border-aqua-mint/33 bg-linear-120/srgb from-[#153050]/53 to-transparent to-60%" : "border-space-blue"}`}
      >
        <div className="mb-3 flex flex-wrap items-center gap-3.5 md:mb-4 lg:min-h-12 lg:flex-nowrap lg:gap-4">
          <IconTile iconName="IoBriefcase" />
          <div className="min-w-[calc(100%-62px)] flex-1 md:-my-1 lg:min-w-0">
            <h3 className="text-[19px] leading-tight font-semibold tracking-tight text-white md:text-[21px]">
              {roles ? companyLink : position}
            </h3>
            {roles ? (
              <p className="text-[17px] font-medium">{position}</p>
            ) : (
              companyLink
            )}
          </div>
          {badge != null && (
            <motion.span
              variants={experienceCardAnimations.badge}
              className="bg-aqua-mint text-navy-blue -mt-1 ml-15.5 rounded-full px-3 py-[3px] text-sm leading-[1.6] font-semibold whitespace-nowrap lg:mt-0 lg:ml-auto"
            >
              {badge}
            </motion.span>
          )}
        </div>

        <motion.div variants={experienceCardAnimations.bulletPoints}>
          {roles && (
            <ul className="mb-4">
              {roles.map((role) => (
                <motion.li
                  key={role.id}
                  variants={experienceCardAnimations.bulletPoint}
                  className="border-aqua-mint before:border-aqua-mint before:bg-midnight-navy first:before:bg-aqua-mint after:bg-aqua-mint/40 relative flex flex-col justify-between gap-x-4 gap-y-1 py-[7px] pl-6.5 before:absolute before:top-[15px] before:left-0 before:h-3 before:w-3 before:rounded-full before:border-2 after:absolute after:top-[27px] after:left-[5px] after:h-[calc(100%-12px)] after:w-0.5 last:after:hidden md:flex-row md:items-baseline"
                >
                  <span className="text-lg font-semibold text-white">
                    {role.position}
                  </span>
                  <span className="text-misty-blue text-base whitespace-nowrap">
                    {role.startDate} - {role.endDate}
                  </span>
                </motion.li>
              ))}
            </ul>
          )}

          <ul className="grid gap-1.5 text-[17px] leading-[1.6]">
            {bulletPoints.map(({ id, bulletPoint }) => (
              <motion.li
                key={id}
                variants={experienceCardAnimations.bulletPoint}
                className="before:bg-aqua-mint relative pl-5.5 before:absolute before:top-[0.68em] before:left-1 before:h-1.5 before:w-1.5 before:rounded-full"
              >
                {bulletPoint}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <TagList className="mt-4" tags={tags} />
      </motion.article>
    </motion.li>
  );
};
