// Framer-motion
import {
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

// React
import { PointerEvent } from "react";

// Constants
import { TILT_X, TILT_Y, tiltSpring } from "./constants";

// Hooks
import { useSectionInView } from "hooks/useSectionInView";

export const useProjectCard = () => {
  const { motionProps, ref } = useSectionInView<HTMLLIElement>();
  const shouldReduceMotion = useReducedMotion() === true;

  const rotateX = useSpring(0, tiltSpring);
  const rotateY = useSpring(0, tiltSpring);
  const lightX = useMotionValue(50);
  const lightY = useMotionValue(50);

  const light = useMotionTemplate`radial-gradient(340px at ${lightX}% ${lightY}%, #64ffda24, transparent 70%)`;

  // The light and the tilt follow the mouse
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;

    const { height, left, top, width } =
      event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - left) / width;
    const y = (event.clientY - top) / height;

    lightX.set(x * 100);
    lightY.set(y * 100);

    if (!shouldReduceMotion) {
      rotateX.set((0.5 - y) * 2 * TILT_X);
      rotateY.set((x - 0.5) * 2 * TILT_Y);
    }
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return {
    handlePointerLeave,
    handlePointerMove,
    light,
    motionProps,
    ref,
    rotateX,
    rotateY,
  };
};
