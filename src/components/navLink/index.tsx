// Framer-motion
import { motion } from "framer-motion";

// Constants
import { navLinkTransition } from "./constants";

// Hooks
import { useClickAnimation } from "hooks/useClickAnimation";

export type TNavLinkProps = {
  /**
   * The section id.
   */
  id: string;

  /**
   * Whether the section is being read.
   * @default false
   */
  isActive?: boolean;

  /**
   * The nav link label.
   */
  label: string;
};

export const NavLink: React.FC<TNavLinkProps> = ({
  id,
  isActive = false,
  label,
}) => {
  const { animateClick } = useClickAnimation();

  return (
    <a
      aria-current={isActive ? "true" : undefined}
      className={`hover:text-aqua-mint focus-ring relative block px-3 py-2.5 text-lg leading-normal font-medium transition-colors ${isActive ? "text-aqua-mint" : "text-white"}`}
      href={`#${id}`}
      onClick={animateClick}
    >
      <span className="block">{label}</span>
      {isActive && (
        <motion.span
          layoutId="nav-link-underline"
          transition={navLinkTransition}
          className="bg-aqua-mint absolute inset-x-0 bottom-0 h-0.5"
        />
      )}
    </a>
  );
};
