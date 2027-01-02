// Framer-motion
import { motion } from "framer-motion";

// Components
import { NetworkRow, TNetworkRowProps } from "components/networkRow";

// Constants
import { networkPanelAnimations } from "./constants";

// Hooks
import { useNetworkPanel } from "./useNetworkPanel";

export type TNetworkPanelProps = {
  /**
   * Whether the panel is open.
   */
  isActive: boolean;

  /**
   * The requests, which are links if they have an href.
   */
  requests: (Omit<TNetworkRowProps, "isAnswered"> & {
    id: string;
  })[];

  /**
   * The text that shows up when all the requests are answered.
   */
  summary: string;
};

export const NetworkPanel: React.FC<TNetworkPanelProps> = ({
  isActive,
  requests,
  summary,
}) => {
  const { answeredCount } = useNetworkPanel(requests.length, isActive);

  return (
    <motion.div
      variants={networkPanelAnimations.container}
      className="font-space-grotesk h-full overflow-x-hidden overflow-y-auto text-[15px] leading-[1.3]"
    >
      <div className="border-space-blue text-misty-blue grid min-h-7.5 grid-cols-[1fr_auto] items-center gap-2.5 border-b px-3 text-sm md:grid-cols-[1fr_48px_92px] md:gap-3 md:px-4">
        <span>Name</span>
        <span className="hidden md:inline">Status</span>
      </div>

      {requests.map(({ id, ...request }, index) => (
        <NetworkRow key={id} {...request} isAnswered={index < answeredCount} />
      ))}

      <p className="text-misty-blue px-4 py-2.5 text-sm">
        {answeredCount < requests.length
          ? `${answeredCount} / ${requests.length}`
          : summary}
      </p>
    </motion.div>
  );
};
