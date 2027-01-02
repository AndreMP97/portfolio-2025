// Framer-motion
import { motion } from "framer-motion";

// Components
import Hamburger from "hamburger-react";
import { LogoLink } from "components/logoLink";
import { DesktopNavbar } from "./components/desktop";
import { MobileNavbar } from "./components/mobile";

// Config
import { navbarConfig, navbarLogoId } from "config/navbar";

// Constants
import { navbarAnimations } from "./constants";

// Hooks
import { useNavbar } from "./useNavbar";

export const Navbar: React.FC = () => {
  const { logoProps, navLinks, resumeButton, socialButtons } = navbarConfig;
  const {
    activeSection,
    closeMobileMenu,
    isMobileMenuOpen,
    logoMotionProps,
    motionProps,
    toggleMobileMenu,
  } = useNavbar();

  return (
    <motion.header
      layoutRoot
      variants={navbarAnimations.container}
      {...motionProps}
      className="border-b-space-blue bg-navy-blue z-navbar fixed inset-x-0 top-0 flex h-20 items-center border-b border-solid whitespace-nowrap"
    >
      <nav
        className="container-layout flex flex-1 items-center justify-between"
        aria-label="Main navigation"
      >
        <motion.div
          id={navbarLogoId}
          variants={navbarAnimations.logo}
          {...logoMotionProps}
          className="-rotate-12"
        >
          <LogoLink {...logoProps} onClick={closeMobileMenu} />
        </motion.div>

        <DesktopNavbar
          activeSection={activeSection}
          navLinks={navLinks}
          resumeButton={resumeButton}
        />

        {/* Mobile Toggle Button */}
        <motion.div
          variants={navbarAnimations.toggle}
          className="focus-within:outline-lavender-blue -mr-2.5 rounded-md text-white lg:hidden"
        >
          <Hamburger
            distance="md"
            label="Menu"
            size={28}
            toggled={isMobileMenuOpen}
            toggle={toggleMobileMenu}
          />
        </motion.div>
      </nav>

      <MobileNavbar
        activeSection={activeSection}
        isOpen={isMobileMenuOpen}
        navLinks={navLinks}
        onClose={closeMobileMenu}
        resumeButton={resumeButton}
        socialButtons={socialButtons}
      />
    </motion.header>
  );
};
