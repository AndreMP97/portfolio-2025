// Components
import { Icon } from "components/icon";
import { IconTile } from "components/iconTile";
import { TagList } from "components/tagList";

// Constants
import { educationCardAnimations } from "./constants";

// Framer-motion
import { motion } from "framer-motion";

// Hooks
import { useIconAnimation } from "hooks/useIconAnimation";
import { useSectionInView } from "hooks/useSectionInView";

// Types
import { educationCardType, TEducationCardType } from "./types";
import { useMemo } from "react";
import { TIconName } from "components/icon/types";

export type TEducationCardProps = {
  /**
   * The education card description
   */
  description: string;

  /**
   * The education card end date
   */
  endDate: string;

  /**
   * The education card link
   * @optional
   */
  link?: {
    href: string;
    label: string;
  };

  /**
   * The education card place
   */
  place: string;

  /**
   * The education card start date
   */
  startDate?: string;

  /**
   * The education card tags
   */
  tags: {
    description: string;
    id: string;
  }[];

  /**
   * The education card title
   */
  title: string;

  /**
   * The education card type
   */
  type: TEducationCardType;
};

export const EducationCard: React.FC<TEducationCardProps> = ({
  description,
  endDate,
  link,
  place,
  startDate,
  tags,
  title,
  type,
}) => {
  const { ref, motionProps } = useSectionInView();

  const iconName: TIconName = useMemo(
    () => (type === educationCardType.university ? "IoSchool" : "IoRibbon"),
    [type],
  );
  const { animateIcon } = useIconAnimation(iconName);

  return (
    <motion.div
      ref={ref}
      {...motionProps}
      onPointerEnter={animateIcon}
      variants={educationCardAnimations.container}
      className="group border-space-blue bg-midnight-navy hover:border-aqua-mint relative flex flex-col gap-4 overflow-hidden rounded-xl border bg-linear-120/srgb from-[#153050]/53 to-transparent to-60% px-5 py-5.5 transition-colors duration-300 md:flex-row md:gap-6 md:p-7.5"
    >
      <span
        aria-hidden="true"
        className="text-aqua-mint absolute top-[22%] -right-4.5 -translate-y-1/2 opacity-7 transition-[opacity,rotate] duration-500 group-hover:opacity-13 motion-safe:group-hover:-rotate-6 md:top-1/2 md:right-6 [&_svg]:h-32.5 [&_svg]:w-32.5 md:[&_svg]:h-57.5 md:[&_svg]:w-57.5"
      >
        <Icon iconName={iconName} />
      </span>

      <IconTile iconName={iconName} size="lg" />

      <div className="relative flex-1">
        <h3 className="text-xl leading-tight font-semibold tracking-tight text-white md:text-[23px]">
          {title}
        </h3>

        <p className="mt-1.5 text-lg leading-[1.6] font-medium">
          {place}{" "}
          <span className="text-misty-blue">
            | {startDate != null && `${startDate} - `}
            {endDate}
          </span>
        </p>

        <p className="mt-2.5 text-[17px] leading-[1.6]">{description}</p>

        <TagList className="mt-4" tags={tags} />

        {link && (
          <a
            className="text-aqua-mint focus-ring mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-5"
            href={link.href}
          >
            {link.label}
          </a>
        )}
      </div>
    </motion.div>
  );
};
