// Framer-motion
import {
  DOMKeyframesDefinition,
  ValueAnimationTransition,
} from "framer-motion";

// Types
import { TIconName } from "components/icon/types";

export type TIconAnimationStep = {
  /**
   * The keyframes, which always end where they start.
   */
  keyframes: DOMKeyframesDefinition;

  /**
   * The part of the icon that moves. The build adds a prefix to the classes
   * inside the SVG files, so they are matched with `*=`.
   * @default the whole icon
   */
  selector?: string;

  /**
   * The keyframes transition.
   */
  transition: ValueAnimationTransition;
};

/**
 * What each icon does when its card is hovered.
 */
export const iconAnimations: Partial<Record<TIconName, TIconAnimationStep[]>> =
  {
    // The bag sways
    IoBriefcase: [
      { keyframes: { rotate: [0, -10, 8, 0] }, transition: { duration: 0.6 } },
    ],
    // The brackets open and the slash tilts
    IoCodeSlashOutline: [
      {
        keyframes: { x: [0, -34, -34, 0] },
        selector: '[class*="icon-bracket-left"]',
        transition: { duration: 1, times: [0, 0.3, 0.7, 1] },
      },
      {
        keyframes: { x: [0, 34, 34, 0] },
        selector: '[class*="icon-bracket-right"]',
        transition: { duration: 1, times: [0, 0.3, 0.7, 1] },
      },
      {
        keyframes: { rotate: [0, 14, 14, 0] },
        selector: '[class*="icon-slash"]',
        transition: { duration: 1, times: [0, 0.3, 0.7, 1] },
      },
    ],
    // The branch draws itself
    IoGitMergeOutline: [
      {
        keyframes: { pathLength: [0, 1] },
        selector: ".card-icon > *",
        transition: { duration: 0.9, ease: "easeInOut" },
      },
    ],
    // The hammer strikes twice
    IoHammer: [
      {
        keyframes: {
          originX: [0.12, 0.12],
          originY: [0.88, 0.88],
          rotate: [0, -32, 10, -24, 10, 0],
        },
        transition: { duration: 0.9, times: [0, 0.22, 0.36, 0.52, 0.66, 0.8] },
      },
    ],
    // The atom spins
    IoLogoReact: [
      {
        keyframes: { rotate: [0, 360] },
        transition: { duration: 1.6, ease: "easeInOut" },
      },
    ],
    // The phone turns to landscape and back
    IoPhonePortraitOutline: [
      {
        keyframes: { rotate: [0, -90, -90, 0] },
        transition: { duration: 1, times: [0, 0.3, 0.6, 1] },
      },
    ],
    // The cap is thrown in the air
    IoSchool: [
      {
        keyframes: { rotate: [0, -20, 14, 0], y: [0, -16, -14, 0] },
        transition: { duration: 0.9 },
      },
    ],
    // The needle revs around the middle of the gauge
    IoSpeedometer: [
      {
        keyframes: {
          originX: [0.32, 0.32],
          originY: [0.75, 0.75],
          rotate: [0, -95, 34, 24, 32, 0],
        },
        selector: '[class*="icon-needle"]',
        transition: { duration: 1.3, times: [0, 0.25, 0.7, 0.8, 0.88, 1] },
      },
    ],
  };
