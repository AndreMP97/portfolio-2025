// Framer-motion
import { motion } from "framer-motion";

// Constants
import { inspectorAnimations, tabUnderlineTransition } from "./constants";

// Hooks
import { useInspector } from "./useInspector";

export type TInspectorTab = {
  /**
   * The tab id.
   */
  id: string;

  /**
   * The tab label.
   */
  label: string;

  /**
   * Renders the panel of the tab.
   */
  renderPanel: (isActive: boolean) => React.ReactNode;
};

export type TInspectorProps = {
  /**
   * The tab that is open at first.
   * @default the first tab
   */
  defaultTabId?: string;

  /**
   * The inspector tabs.
   */
  tabs: TInspectorTab[];
};

export const Inspector: React.FC<TInspectorProps> = ({
  defaultTabId,
  tabs,
}) => {
  const {
    activeTabId,
    baseId,
    handleKeyDown,
    isVisible,
    motionProps,
    ref,
    setActiveTabId,
    shouldReduceMotion,
    tabRefs,
  } = useInspector(
    tabs.map(({ id }) => id),
    defaultTabId,
  );

  return (
    <motion.div
      ref={ref}
      variants={inspectorAnimations.container}
      {...motionProps}
      className="border-charcoal-navy bg-abyss-blue min-w-0 overflow-hidden rounded-xl border shadow-[0_20px_40px_#0005]"
    >
      <div
        aria-label="Inspector"
        className="border-charcoal-navy bg-midnight-navy flex border-b px-1.5"
        role="tablist"
      >
        {tabs.map(({ id, label }) => {
          const isActive = id === activeTabId;

          return (
            <button
              key={id}
              ref={(element) => {
                tabRefs.current[id] = element;
              }}
              aria-controls={`${baseId}-${id}-panel`}
              aria-selected={isActive}
              className={`outline-lavender-blue relative h-11 cursor-pointer px-3 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:-outline-offset-4 ${isActive ? "text-aqua-mint" : "text-misty-blue hover:text-white"}`}
              id={`${baseId}-${id}-tab`}
              onClick={() => setActiveTabId(id)}
              onKeyDown={handleKeyDown}
              role="tab"
              tabIndex={isActive ? 0 : -1}
              type="button"
            >
              <span className="click-target block">{label}</span>
              {isActive && (
                <motion.span
                  layoutId={`${baseId}-underline`}
                  transition={tabUnderlineTransition}
                  className="bg-aqua-mint absolute inset-x-0 bottom-0 h-0.5"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="relative">
        {/* The panels stay mounted, so the console keeps its history */}
        {tabs.map(({ id, renderPanel }) => {
          const isActive = id === activeTabId;

          return (
            <motion.div
              key={id}
              animate={
                (isActive && isVisible) || shouldReduceMotion
                  ? "visible"
                  : "hidden"
              }
              aria-labelledby={`${baseId}-${id}-tab`}
              className="h-67 font-mono text-sm md:text-[15px]"
              hidden={!isActive}
              id={`${baseId}-${id}-panel`}
              initial={shouldReduceMotion ? false : "hidden"}
              role="tabpanel"
            >
              {renderPanel(isActive && isVisible)}
            </motion.div>
          );
        })}

        {isVisible && !shouldReduceMotion && (
          <motion.div
            key={activeTabId}
            animate="visible"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            initial="hidden"
            variants={inspectorAnimations.scanLine}
          >
            <div className="border-aqua-mint/70 to-aqua-mint/12 absolute inset-x-0 bottom-full h-8.5 border-b-2 bg-linear-to-b from-transparent" />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
