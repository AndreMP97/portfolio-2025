// Framer-motion
import { motion } from "framer-motion";

// Components
import { Icon } from "components/icon";
import { IconTile } from "components/iconTile";

// Constants
import { networkRowAnimations } from "./constants";

// Types
import { TIconName } from "components/icon/types";

export type TNetworkRowProps = {
  /**
   * What the link does.
   * @optional
   */
  action?: string;

  /**
   * The text below the name.
   */
  detail: string;

  /**
   * The request href. The row is not a link without it.
   * @optional
   */
  href?: string;

  /**
   * The request icon.
   */
  iconName: TIconName;

  /**
   * Whether the request was already answered.
   */
  isAnswered: boolean;

  /**
   * Whether the link opens another website.
   * @default false
   */
  isExternal?: boolean;

  /**
   * The request name.
   */
  name: string;

  /**
   * The request status.
   * @default 200
   */
  status?: number;
};

export const NetworkRow: React.FC<TNetworkRowProps> = ({
  action,
  detail,
  href,
  iconName,
  isAnswered,
  isExternal = false,
  name,
  status = 200,
}) => {
  const hasFailed = status >= 400;
  const Wrapper = href != null ? "a" : "div";

  return (
    <motion.div
      variants={networkRowAnimations.row}
      className="border-space-blue relative border-b"
    >
      <Wrapper
        {...(href != null ? { href } : {})}
        {...(isExternal
          ? { rel: "noopener noreferrer", target: "_blank" }
          : {})}
        className={`group outline-lavender-blue block transition-colors focus-visible:outline-2 focus-visible:-outline-offset-3 ${href != null ? "hover:bg-aqua-mint/9 focus-visible:bg-aqua-mint/9" : ""} ${hasFailed ? "bg-soft-coral/8" : ""}`}
      >
        <motion.span
          animate={hasFailed && isAnswered ? "failed" : "idle"}
          initial="idle"
          variants={networkRowAnimations.content}
          className="grid min-h-12.5 grid-cols-[34px_1fr_auto] items-center gap-2.5 px-3 md:grid-cols-[36px_1fr_48px_92px] md:gap-3 md:px-4"
        >
          <IconTile
            className={
              hasFailed
                ? "border-soft-coral/30! bg-soft-coral/10! text-soft-coral!"
                : ""
            }
            iconName={iconName}
            size="sm"
          />

          <span className="min-w-0">
            <span
              className={`block truncate font-semibold ${hasFailed ? "text-soft-coral" : "text-white"}`}
            >
              {name}
            </span>
            <span className="text-misty-blue block truncate text-[13px]">
              {detail}
            </span>
          </span>

          <span
            className={`${hasFailed ? "text-soft-coral" : "text-aqua-mint hidden md:inline"}`}
          >
            {isAnswered ? (
              <motion.span
                key={status}
                animate="visible"
                initial="hidden"
                variants={networkRowAnimations.status}
                className="inline-block"
              >
                {status}
              </motion.span>
            ) : (
              "…"
            )}
          </span>

          {action != null && (
            <span className="text-sky-blue group-hover:text-aqua-mint group-focus-visible:text-aqua-mint flex items-center gap-1.5 justify-self-end whitespace-nowrap">
              {action}
              <Icon
                className="transition-[translate] duration-250 motion-safe:group-hover:translate-x-[3px] motion-safe:group-hover:-translate-y-[3px]"
                iconName="IoArrowUpRight"
                size={14}
              />
            </span>
          )}
        </motion.span>
      </Wrapper>

      <motion.span
        aria-hidden="true"
        variants={networkRowAnimations.progress}
        className={`pointer-events-none absolute inset-x-0 -bottom-px h-0.5 origin-left ${hasFailed ? "bg-soft-coral" : "bg-aqua-mint"}`}
      />
    </motion.div>
  );
};
