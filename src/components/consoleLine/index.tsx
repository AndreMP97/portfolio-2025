// Framer-motion
import { motion, Variants } from "framer-motion";

// Hooks
import { useTypedText } from "./useTypedText";

// Types
import { TConsoleLine } from "./types";

export type TConsoleLineProps = Omit<TConsoleLine, "id"> & {
  /**
   * The console line animations.
   * @optional
   */
  variants?: Variants;
};

const consoleLineColors = {
  error: "text-soft-coral",
  input: "text-lavender-blue before:text-sky-blue before:content-['›_']",
  message: "text-lavender-blue",
  output: "text-aqua-mint",
} as const;

export const ConsoleLine: React.FC<TConsoleLineProps> = ({
  isTyped = false,
  text,
  type,
  variants,
}) => {
  const { isTyping, remainingText, typedText } = useTypedText(text, isTyped);

  return (
    <motion.p
      variants={variants}
      className={`border-space-blue border-b py-[3px] wrap-anywhere whitespace-pre-wrap ${consoleLineColors[type]}`}
    >
      {typedText}
      {isTyping && (
        <>
          <span className="bg-aqua-mint -mr-[0.55em] inline-block h-[1.05em] w-[0.55em] align-[-0.18em]" />
          <span className="opacity-0">{remainingText}</span>
        </>
      )}
    </motion.p>
  );
};
