// Framer-motion
import { motion } from "framer-motion";

// Components
import { ConsoleLine } from "components/consoleLine";

// Constants
import { consolePanelAnimations, TYPED_LINES } from "./constants";

// Hooks
import { useConsolePanel } from "./useConsolePanel";

// Types
import { TConsoleLine } from "components/consoleLine/types";
import { TConsoleCommand } from "./types";

export type TConsolePanelProps = {
  /**
   * The commands that the console answers to. It's only a log without them.
   * @optional
   */
  commands?: TConsoleCommand[];

  /**
   * The lines that are there from the start.
   */
  welcomeLines: TConsoleLine[];
};

export const ConsolePanel: React.FC<TConsolePanelProps> = ({
  commands,
  welcomeLines,
}) => {
  const {
    handleSubmit,
    lines,
    runCommand,
    scrollRef,
    setValue,
    suggestions,
    value,
  } = useConsolePanel(commands ?? [], welcomeLines);

  return (
    <motion.div
      ref={scrollRef}
      variants={consolePanelAnimations.container}
      className="h-full overflow-y-auto px-4 py-2.5 text-sm leading-[1.6]"
    >
      <motion.div variants={consolePanelAnimations.lines} role="log">
        {lines.map(({ id, ...line }, index) => (
          <ConsoleLine
            key={id}
            {...line}
            variants={
              index >= lines.length - TYPED_LINES
                ? consolePanelAnimations.line
                : undefined
            }
          />
        ))}
      </motion.div>

      {!!commands && (
        <>
          <motion.form
            variants={consolePanelAnimations.form}
            className="text-sky-blue flex items-center gap-2 focus-within:shadow-[inset_0_-1px_var(--color-aqua-mint)]"
            onSubmit={handleSubmit}
          >
            <span aria-hidden="true">›</span>
            <input
              aria-label="Console command"
              autoCapitalize="off"
              autoComplete="off"
              className="caret-aqua-mint placeholder:text-dusty-blue min-h-9 min-w-0 flex-1 text-base text-white outline-none"
              onChange={(event) => setValue(event.target.value)}
              placeholder="type help"
              spellCheck={false}
              value={value}
            />
          </motion.form>

          <motion.div
            variants={consolePanelAnimations.suggestions}
            className="flex flex-wrap gap-1.5 pt-2.5 pb-1.5"
          >
            {suggestions.map((suggestion) => (
              <motion.button
                key={suggestion}
                variants={consolePanelAnimations.suggestion}
                className="text-sky-blue hover:border-aqua-mint hover:text-aqua-mint focus-ring min-h-8 cursor-pointer rounded-full border border-[#2f4a75] px-3 transition-colors"
                onClick={() => runCommand(suggestion)}
                type="button"
              >
                {suggestion}
              </motion.button>
            ))}
          </motion.div>
        </>
      )}
    </motion.div>
  );
};
