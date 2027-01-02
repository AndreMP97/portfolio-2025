// Framer-motion
import { motion } from "framer-motion";

// Constants
import { signatureAnimations, signaturePaths } from "./constants";

export type TSignatureProps = {
  /**
   * The signature className.
   * @optional
   */
  className?: string;

  /**
   * Whether the signature is drawn when it mounts.
   * @default false
   */
  isDrawn?: boolean;
};

export const Signature: React.FC<TSignatureProps> = ({
  className = "",
  isDrawn = false,
}) => {
  return (
    <motion.svg
      animate="visible"
      aria-hidden="true"
      className={`block overflow-visible ${className}`.trim()}
      initial={isDrawn ? "hidden" : false}
      viewBox="-60 -860 1940 980"
    >
      {signaturePaths.map(({ id, path }, index) =>
        isDrawn ? (
          <motion.path
            key={id}
            custom={index}
            d={path}
            fill="#ffffff"
            strokeLinecap="round"
            strokeWidth={13}
            variants={signatureAnimations.path}
          />
        ) : (
          <path
            key={id}
            d={path}
            fill="currentColor"
            stroke="currentColor"
            strokeWidth={13}
          />
        ),
      )}
    </motion.svg>
  );
};
