// Framer-motion
import { motion } from "framer-motion";

// Components
import { Signature } from "components/signature";

// Constants
import {
  FLIGHT_DURATION,
  glowVariants,
  panelVariants,
  seamVariants,
  SIGNATURE_ROTATION,
  signatureTrail,
  signatureVariants,
} from "./constants";

// Hooks
import { useLoader } from "./useLoader";

export const Loader: React.FC = () => {
  const {
    flight,
    handleFlightComplete,
    hideLoader,
    isPageReady,
    leftPanelClass,
    leftPanelAnimate,
    rightPanelAnimate,
    rightPanelClass,
    seamAnimate,
    seamClasses,
    signatureRef,
  } = useLoader();

  if (hideLoader) return null;

  return (
    <div
      aria-hidden="true"
      className="z-loader pointer-events-none fixed inset-0 overflow-hidden"
    >
      {/* Left Panel */}
      <motion.div
        animate={leftPanelAnimate}
        className={leftPanelClass}
        variants={panelVariants}
      />

      {/* Right Panel */}
      <motion.div
        animate={rightPanelAnimate}
        className={rightPanelClass}
        variants={panelVariants}
      />

      {/* Light between the panels */}
      {seamClasses.map((seamClass) => (
        <motion.div
          key={seamClass}
          animate={seamAnimate}
          className={`bg-aqua-mint absolute shadow-[0_0_14px_var(--color-aqua-mint)] ${seamClass}`}
          initial="hidden"
          variants={seamVariants}
        />
      ))}

      <div className="absolute inset-0 grid grid-cols-[100%] grid-rows-[100%] place-items-center *:col-start-1 *:row-start-1">
        <motion.div
          animate={seamAnimate}
          className="h-[520px] w-[520px] rounded-full bg-[radial-gradient(#64ffda1f,transparent_65%)]"
          initial="hidden"
          variants={glowVariants}
        />

        {/* Trail of the signature */}
        {flight != null &&
          signatureTrail.map(({ delay, id, opacity }) => (
            <motion.div
              key={id}
              animate={{
                ...flight,
                opacity: [0, opacity, 0, 0],
                transition: {
                  ...flight.transition,
                  delay,
                  opacity: {
                    duration: FLIGHT_DURATION,
                    times: [0, 0.45, 0.86, 1],
                  },
                },
              }}
              className="text-aqua-mint w-47.5"
              initial={{ opacity: 0, rotate: SIGNATURE_ROTATION }}
            >
              <Signature />
            </motion.div>
          ))}

        {/* Signature that is drawn and then lands on the navbar */}
        <motion.div
          ref={signatureRef}
          animate={flight}
          className="w-47.5 will-change-transform"
          initial={{ rotate: SIGNATURE_ROTATION }}
          onAnimationComplete={handleFlightComplete}
        >
          <motion.div
            animate={isPageReady ? "hop" : undefined}
            className="will-change-transform"
            variants={signatureVariants}
          >
            <Signature isDrawn isPaused={!isPageReady} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
