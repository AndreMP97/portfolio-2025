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
                className="link-underline text-lavender-blue focus-ring block py-2.5 hover:text-white"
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
