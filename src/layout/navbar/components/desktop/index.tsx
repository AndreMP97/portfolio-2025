// Framer Motion
import { motion } from "framer-motion";

// Components
import { ButtonLink, TButtonLinkProps } from "components/buttonLink";
import { NavLink } from "components/navLink";

// Config
import { TSection } from "config/sections";

// Constants
import { navbarAnimations } from "layout/navbar/constants";

export type TDesktopNavbarProps = {
  /**
   * The id of the section that is being read
   * @optional
   */
  activeSection?: string;

  /**
   * The navbar links
   * @requires
   */
  navLinks: TSection[];

  /**
   * The resume button
   */
  resumeButton: TButtonLinkProps;
};

export const DesktopNavbar: React.FC<TDesktopNavbarProps> = ({
  activeSection,
  navLinks,
  resumeButton,
}) => {
  return (
    <motion.ul
      variants={navbarAnimations.desktopLinks}
      className="hidden items-center lg:flex"
    >
      {navLinks.map(({ id, title }) => (
        <motion.li key={id} variants={navbarAnimations.desktopLinkItem}>
          <NavLink id={id} isActive={id === activeSection} label={title} />
        </motion.li>
      ))}
      <motion.li variants={navbarAnimations.desktopLinkItem} className="ml-3.5">
        <ButtonLink {...resumeButton} size="sm" />
      </motion.li>
    </motion.ul>
  );
};
