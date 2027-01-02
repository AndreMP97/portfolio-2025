// Framer-motion
import { motion } from "framer-motion";

// Components
import { ButtonLink } from "components/buttonLink";
import { Inspector } from "components/inspector";
import { ConsolePanel } from "components/inspector/components/console";
import { NetworkPanel } from "components/inspector/components/network";
import { LogoLink } from "components/logoLink";

// Constants
import { notFoundPageAnimations } from "./constants";

// Data
import { notFoundData } from "data/notFound";

// Hooks
import { useLoadingAnimation } from "hooks/useLoadingAnimation";

export const NotFoundPage: React.FC = () => {
  const {
    button,
    code,
    console: consoleData,
    description,
    network,
    title,
  } = notFoundData;
  const { motionProps } = useLoadingAnimation();

  return (
    <div className="bg-navy-blue font-space-grotesk text-lavender-blue flex min-h-svh flex-col overflow-x-clip">
      <header className="border-b-space-blue border-b">
        <div className="container-layout flex h-20 items-center">
          <div className="-rotate-12 text-white">
            <LogoLink ariaLabel="André Pacheco, back to home" href="/" />
          </div>
        </div>
      </header>

      <main className="container-layout grid flex-1 content-center items-center gap-8 py-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-12">
        <div className="min-w-0">
          <motion.p
            aria-hidden="true"
            variants={notFoundPageAnimations.code}
            {...motionProps}
            className="mb-5 flex text-[clamp(88px,13vw,168px)] leading-[0.9] font-bold tracking-[-0.05em] text-transparent [-webkit-text-stroke:2px_var(--color-aqua-mint)]"
          >
            {code.split("").map((digit, index) => (
              <motion.span
                key={`${digit}-${index}`}
                variants={notFoundPageAnimations.digit}
              >
                <span className="motion-safe:hover:animate-digit-wobble inline-block">
                  {digit}
                </span>
              </motion.span>
            ))}
          </motion.p>

          <h1 className="text-[clamp(32px,4vw,46px)] leading-tight font-bold tracking-tight text-white">
            {title}
          </h1>
          <p className="mt-4 mb-7 max-w-[36em] text-lg leading-[1.6] md:text-xl md:leading-[1.6]">
            {description}
          </p>
          <ButtonLink {...button} />
        </div>

        <Inspector
          defaultTabId="network"
          tabs={[
            {
              id: "console",
              label: "Console",
              renderPanel: () => <ConsolePanel {...consoleData} />,
            },
            {
              id: "network",
              label: "Network",
              renderPanel: (isActive) => (
                <NetworkPanel {...network} isActive={isActive} />
              ),
            },
          ]}
        />
      </main>
    </div>
  );
};
