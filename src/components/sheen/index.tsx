// Framer-motion
import { motion } from "framer-motion";

// Constants
import { sheenAnimations } from "./constants";

export type TSheenProps = {
  /**
   * The sheen className, to change its color.
   * @default "via-aqua-mint/15"
   */
  className?: string;
};

/**
 * Light that sweeps across the closest motion parent with `whileHover="hover"`.
 */
export const Sheen: React.FC<TSheenProps> = ({
  className = "via-aqua-mint/15",
}) => {
  return (
    <motion.span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 bg-linear-110/srgb from-transparent from-35% via-50% to-transparent to-65% ${className}`}
      style={{ x: "-110%" }}
      transition={{ duration: 0 }}
      variants={sheenAnimations.light}
    />
  );
};
