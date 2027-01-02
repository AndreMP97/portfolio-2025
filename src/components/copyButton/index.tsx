// Framer-motion
import { motion } from "framer-motion";

// Components
import { Icon } from "components/icon";

// Hooks
import { useCopyButton } from "./useCopyButton";

export type TCopyButtonProps = {
  /**
   * The copy button aria-label.
   */
  label: string;

  /**
   * The text to copy.
   */
  value: string;
};

export const CopyButton: React.FC<TCopyButtonProps> = ({ label, value }) => {
  const { handleCopy, result } = useCopyButton(value);

  return (
    <>
      <button
        aria-label={label}
        className="group text-aqua-mint hover:bg-aqua-mint/12 focus-ring grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-lg transition-colors"
        onClick={handleCopy}
        title={label}
        type="button"
      >
        {result === "copied" ? (
          <motion.svg
            animate={{ scale: [1, 1.2, 1] }}
            aria-hidden="true"
            className="h-5.5 w-5.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            viewBox="0 0 24 24"
          >
            <motion.path
              animate={{ pathLength: 1 }}
              d="m4 12 6 6L20 6"
              initial={{ pathLength: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          </motion.svg>
        ) : (
          <Icon
            className="[&_rect]:transition-[translate] motion-safe:group-hover:[&_rect]:translate-x-[24px] motion-safe:group-hover:[&_rect]:translate-y-[24px]"
            iconName="IoCopyOutline"
            size={22}
          />
        )}
      </button>
      <span className="text-aqua-mint text-[15px]" role="status">
        {result === "copied" && "Copied"}
        {result === "failed" && "Couldn’t copy"}
      </span>
    </>
  );
};
