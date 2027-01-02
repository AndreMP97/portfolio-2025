// Framer-motion
import { motion } from "framer-motion";

// Hooks
import { useTimelineMarker } from "./useTimelineMarker";

export type TTimelineMarkerProps = {
  /**
   * Whether it's the current position
   * @default false
   */
  isCurrent?: boolean;
};

/**
 * The dot of a timeline item and the line to the next one.
 */
export const TimelineMarker: React.FC<TTimelineMarkerProps> = ({
  isCurrent = false,
}) => {
  const { connectorProgress, connectorRef, dotRef, isDotLit } =
    useTimelineMarker();

  return (
    <>
      {/* Timeline connector, from the middle of this dot to the next one */}
      <span
        ref={connectorRef}
        aria-hidden="true"
        className="bg-aqua-mint/20 absolute top-[13px] left-[7px] h-full w-0.5 group-last/item:hidden md:top-[49px] md:left-[213px]"
      >
        <motion.span
          style={{ scaleY: connectorProgress }}
          className="bg-aqua-mint block h-full origin-top shadow-[0_0_10px_#64ffda99] will-change-transform"
        />
      </span>

      {/* Timeline dot */}
      <motion.span
        ref={dotRef}
        aria-hidden="true"
        animate={{ scale: isDotLit ? [1, 1.5, 1] : 1 }}
        transition={{ duration: 0.5 }}
        className={`absolute top-[5px] left-0 h-4 w-4 rounded-full border-2 transition-[background-color,border-color,box-shadow] duration-300 md:top-[41px] md:left-[206px] ${isDotLit ? "border-aqua-mint" : "border-aqua-mint/60"} ${isCurrent ? "bg-aqua-mint shadow-[0_0_0_6px_#64ffda26]" : "bg-navy-blue group-hover/item:bg-aqua-mint group-hover/item:shadow-[0_0_0_6px_#64ffda26]"}`}
      >
        {isDotLit && (
          <span className="bg-aqua-mint absolute inset-[3px] rounded-full" />
        )}
      </motion.span>
    </>
  );
};
