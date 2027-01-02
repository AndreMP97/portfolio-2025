// Components
import { Icon } from "components/icon";
import { IconTile } from "components/iconTile";
import { Sheen } from "components/sheen";
import { TagList } from "components/tagList";

// Framer-motion
import { motion } from "framer-motion";

// Hooks
import { useIconAnimation } from "hooks/useIconAnimation";

// Types
import { TIconName } from "components/icon/types";

export type TSkillCardProps = {
  /**
   * The skill card description
   * @optional
   */
  description?: string;

  /**
   * The skill card icon
   */
  iconName: TIconName;

  /**
   * Whether the skill card is the bigger one, with the icon in the background
   * @default false
   */
  isFeatured?: boolean;

  /**
   * The skill card tags
   * @optional
   */
  tags?: {
    description: string;
    id: string;
  }[];

  /**
   * The skill card title
   */
  title: string;
};

export const SkillCard: React.FC<TSkillCardProps> = ({
  description,
  iconName,
  isFeatured = false,
  tags,
  title,
}) => {
  const { animateIcon } = useIconAnimation(iconName);

  return (
    <motion.div
      className={`group border-space-blue bg-midnight-navy hover:border-aqua-mint relative flex h-full flex-col gap-3.5 overflow-hidden rounded-xl border shadow-[0_4px_8px_#0002] transition-[border-color,box-shadow,translate,scale] duration-350 md:gap-4 ${
        isFeatured
          ? "bg-linear-120/srgb from-[#153050]/53 to-transparent to-60% p-5 motion-safe:hover:scale-[1.02] md:p-7"
          : "p-4 hover:shadow-[0_16px_28px_#0006] motion-safe:hover:-translate-y-1.5 md:p-5.5"
      }`}
      onPointerEnter={animateIcon}
      whileHover="hover"
    >
      {isFeatured && (
        <span
          aria-hidden="true"
          className="text-aqua-mint absolute top-[38%] -right-4.5 -translate-y-1/2 opacity-7 transition-opacity duration-300 group-hover:opacity-16 md:top-1/2 md:-right-8.5 [&_svg]:h-32.5 [&_svg]:w-32.5 md:[&_svg]:h-47.5 md:[&_svg]:w-47.5"
        >
          <Icon className="card-icon" iconName={iconName} />
        </span>
      )}

      <IconTile
        className="group-hover:bg-aqua-mint/18 group-hover:shadow-[0_0_22px_#64ffda40]"
        iconName={iconName}
        size={isFeatured ? "lg" : "md"}
      />

      <div className="relative">
        <h3
          className={`leading-tight font-semibold tracking-tight text-white ${isFeatured ? "text-[21px] md:text-2xl" : "text-[17px] md:text-lg"}`}
        >
          {title}
        </h3>
        {description != null && (
          <p className="text-misty-blue mt-1 text-[15px] leading-[1.45] md:text-base md:leading-[1.45]">
            {description}
          </p>
        )}
        {!!tags && <TagList className="mt-3" tags={tags} />}
      </div>

      {!isFeatured && <Sheen />}
    </motion.div>
  );
};
