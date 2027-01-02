// Framer-motion
import { animate, useReducedMotion } from "framer-motion";

// React
import { PointerEvent } from "react";

// Types
import { TIconName } from "components/icon/types";

// Utils
import { iconAnimations } from "utils/iconAnimations";

/**
 * Generic hook to animate the icons of a card when it's hovered.
 */
export const useIconAnimation = (iconName: TIconName) => {
  const shouldReduceMotion = useReducedMotion() === true;

  const animateIcon = (event: PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || event.pointerType === "touch") return;

    const card = event.currentTarget;

    iconAnimations[iconName]?.forEach(
      ({ keyframes, selector = ".card-icon", transition }) => {
        animate(card.querySelectorAll(selector), keyframes, transition);
      },
    );
  };

  return { animateIcon };
};
