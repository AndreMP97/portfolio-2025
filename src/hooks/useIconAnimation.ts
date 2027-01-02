// Framer-motion
import { animate, useReducedMotion } from "framer-motion";

// React
import { PointerEvent, useRef } from "react";

// Types
import { TIconName } from "components/icon/types";

// Utils
import { iconAnimations } from "utils/iconAnimations";

/**
 * Generic hook to animate the icons of a card when it's hovered.
 *
 * It waits for the mouse to move, because the browser also "enters" the cards
 * that pass below a still mouse while the page scrolls.
 */
export const useIconAnimation = (iconName: TIconName) => {
  const shouldReduceMotion = useReducedMotion() === true;
  const isHovered = useRef(false);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (isHovered.current) return;

    isHovered.current = true;

    if (shouldReduceMotion || event.pointerType === "touch") return;

    const card = event.currentTarget;

    iconAnimations[iconName]?.forEach(
      ({ keyframes, selector = ".card-icon", transition }) => {
        animate(card.querySelectorAll(selector), keyframes, transition);
      },
    );
  };

  const handlePointerLeave = () => {
    isHovered.current = false;
  };

  return {
    iconHoverProps: {
      onPointerLeave: handlePointerLeave,
      onPointerMove: handlePointerMove,
    },
  };
};
