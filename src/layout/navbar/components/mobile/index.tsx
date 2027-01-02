// Assets
import Photo from "assets/photo.webp";

// Framer Motion
import { motion, AnimatePresence } from "framer-motion";

// Components
import { ButtonLink, TButtonLinkProps } from "components/buttonLink";
import { MobileNavLink } from "components/mobileNavLink";

// Config
import { baseConfig } from "config/base";
import { TSection } from "config/sections";

// Constants
import { navbarAnimations } from "layout/navbar/constants";

// Hooks
import { useMobileNavbar } from "./useMobileNavbar";

export type TMobileNavbarProps = {
  /**
   * The id of the section that is being read
   * @optional
   */
  activeSection?: string;

  /**
   * Whether the mobile navbar is open
   */
  isOpen: boolean;

  /**
   * The navbar links
   */
  navLinks: TSection[];

  /**
   * Callback to close the navbar
   */
  onClose: () => void;

  /**
   * The resume button
   */
  resumeButton: TButtonLinkProps;

  /**
   * The social buttons
   */
  socialButtons: TButtonLinkProps[];
};

export const MobileNavbar: React.FC<TMobileNavbarProps> = ({
  activeSection,
  isOpen,
  navLinks,
  onClose,
  resumeButton,
  socialButtons,
}) => {
  const { motionProps } = useMobileNavbar(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          {...motionProps}
          variants={navbarAnimations.mobileMenu}
          className="bg-navy-blue z-navbar fixed inset-0 top-20 flex flex-col overflow-y-auto px-4 pt-3 pb-5 text-white lg:hidden"
        >
          <div className="flex items-center gap-3.5 px-1 pt-2 pb-4">
            <img
              alt=""
              className="border-aqua-mint h-13 w-13 rounded-full border-2 object-cover"
              src={Photo}
            />
            <div>
              <p className="text-lg leading-snug font-bold">
                {baseConfig.name}
              </p>
              <p className="text-misty-blue text-base">{baseConfig.role}</p>
            </div>
          </div>

          <motion.ul
            variants={navbarAnimations.mobileMenuLinks}
            className="flex flex-col gap-1"
          >
            {navLinks.map(({ iconName, id, title }) => (
              <motion.li
                key={id}
                variants={navbarAnimations.mobileMenuLinksItem}
              >
                <MobileNavLink
                  iconName={iconName}
                  id={id}
                  isActive={id === activeSection}
                  label={title}
                  onClick={onClose}
                />
              </motion.li>
            ))}
          </motion.ul>

          <div className="mt-auto flex gap-3 pt-5">
            <ButtonLink
              {...resumeButton}
              className="flex-1"
              onClick={onClose}
              variant="filled"
            />
            {socialButtons.map((button) => (
              <ButtonLink key={button.id} {...button} onClick={onClose} />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
