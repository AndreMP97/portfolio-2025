// Config
import { footerConfig } from "config/footer";

// Constants
import { footerAnimations } from "./constants";

// Framer-motion
import { motion } from "framer-motion";

// Hooks
import { useFooter } from "./useFooter";

export const Footer: React.FC = () => {
  const { links, name } = footerConfig;
  const { ref, motionProps, currentYear } = useFooter();

  return (
    <footer ref={ref} aria-label="Site footer">
      <motion.div
        variants={footerAnimations.container}
        {...motionProps}
        className="container-layout text-misty-blue flex flex-wrap items-center justify-between gap-4 py-6 text-[15px]"
      >
        <p>
          © {currentYear} {name}
        </p>
        <ul className="flex flex-wrap gap-5.5">
          {links.map(({ href, id, isExternal, label }) => (
            <li key={id}>
              <a
                {...(isExternal === true
                  ? { rel: "noopener noreferrer", target: "_blank" }
                  : {})}
                className="text-lavender-blue focus-ring after:bg-aqua-mint relative block py-2.5 transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:transition-[scale] after:duration-300 hover:text-white hover:after:scale-x-100"
                href={href}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </footer>
  );
};
