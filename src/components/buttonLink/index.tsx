// Components
import { Icon } from "components/icon";
import { Sheen } from "components/sheen";

// Framer-motion
import { motion } from "framer-motion";

// Types
import { TIconName } from "components/icon/types";

export type TButtonLinkProps = {
  /**
   * The button aria-label.
   * @optional
   */
  ariaLabel?: string;

  /**
   * The button className.
   * @optional
   */
  className?: string;

  /**
   * The button href.
   */
  href: string;

  /**
   * The button id.
   */
  id: string;

  /**
   * Whether the button opens another website.
   * @default false
   */
  isExternal?: boolean;

  /**
   * Whether the label is only for screen readers.
   * @default false
   */
  isIconOnly?: boolean;

  /**
   * The button label.
   */
  label: string;

  /**
   * The button left icon.
   * @optional
   */
  leftIcon?: TIconName;

  /**
   * The button additional onClick action.
   * @optional
   */
  onClick?: () => void;

  /**
   * The button right icon.
   * @optional
   */
  rightIcon?: TIconName;

  /**
   * The button size.
   * @default "md"
   */
  size?: TButtonLinkSize;

  /**
   * The button variant.
   * @default "outline"
   */
  variant?: TButtonLinkVariant;
};

const buttonLinkSizes = {
  md: "min-h-13.5 text-lg",
  sm: "min-h-11 text-[17px]",
} as const;

const buttonLinkVariants = {
  filled:
    "relative overflow-hidden bg-aqua-mint text-navy-blue font-semibold hover:bg-[#9dffe8]",
  outline:
    "text-aqua-mint hover:bg-bright-aqua hover:text-navy-blue font-medium",
} as const;

export type TButtonLinkSize = keyof typeof buttonLinkSizes;
export type TButtonLinkVariant = keyof typeof buttonLinkVariants;

export const ButtonLink: React.FC<TButtonLinkProps> = ({
  ariaLabel,
  className = "",
  href,
  isExternal = false,
  isIconOnly = false,
  label,
  leftIcon,
  onClick,
  rightIcon,
  size = "md",
  variant = "outline",
}) => {
  return (
    <motion.a
      {...(isExternal ? { rel: "noopener noreferrer", target: "_blank" } : {})}
      aria-label={ariaLabel}
      className={`border-aqua-mint focus-ring inline-flex items-center justify-center gap-3 rounded-md border leading-normal transition-[background-color,color,translate,scale] duration-200 active:scale-[0.97] motion-safe:hover:-translate-y-0.5 ${isIconOnly ? "w-13.5" : "px-4 md:px-6"} ${buttonLinkSizes[size]} ${buttonLinkVariants[variant]} ${className}`.trim()}
      href={href}
      onClick={onClick}
      whileHover="hover"
    >
      {leftIcon && <Icon iconName={leftIcon} size={22} />}
      <span className={isIconOnly ? "sr-only" : undefined}>{label}</span>
      {rightIcon && <Icon iconName={rightIcon} size={15} />}
      {variant === "filled" && <Sheen className="via-white/55" />}
    </motion.a>
  );
};
