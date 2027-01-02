// Framer-motion
import { cubicBezier, TargetAndTransition } from "framer-motion";

// Constants
import { FLIGHT_DURATION, SIGNATURE_ROTATION } from "./constants";

// The signature dips before it takes off
const DIP = { end: 0.15, rotate: 3, scale: 1.08, y: 9 };
const STEPS = 40;

const flightEase = cubicBezier(0.65, 0, 0.35, 1);

const getCenter = (element: Element) => {
  const { height, left, top, width } = element.getBoundingClientRect();

  return { width, x: left + width / 2, y: top + height / 2 };
};

/**
 * Generates the keyframes that take an element along a curve, until it covers
 * the target.
 */
export const getFlight = (
  element: HTMLElement,
  target: HTMLElement,
): TargetAndTransition => {
  const from = getCenter(element);
  const to = getCenter(target);

  const distanceX = to.x - from.x;
  const distanceY = to.y - from.y;
  // Both are rotated, so the layout width is the one that compares
  const finalScale = target.offsetWidth / element.offsetWidth;

  // Goes up first and then towards the target
  const controlX = distanceX * 0.12;
  const controlY = distanceY * 1.08;

  const rotate = [SIGNATURE_ROTATION, SIGNATURE_ROTATION + DIP.rotate];
  const scale = [1, DIP.scale];
  const times = [0, DIP.end];
  const x = [0, 0];
  const y = [0, DIP.y];

  for (let step = 1; step <= STEPS; step++) {
    const progress = flightEase(step / STEPS);
    const remaining = 1 - progress;

    rotate.push(
      SIGNATURE_ROTATION -
        9 * Math.sin(Math.PI * progress) +
        DIP.rotate * remaining,
    );
    scale.push(DIP.scale + (finalScale - DIP.scale) * progress);
    times.push(DIP.end + (1 - DIP.end) * (step / STEPS));
    x.push(
      2 * remaining * progress * controlX + progress * progress * distanceX,
    );
    y.push(
      remaining * remaining * DIP.y +
        2 * remaining * progress * controlY +
        progress * progress * distanceY,
    );
  }

  return {
    rotate,
    scale,
    transition: { duration: FLIGHT_DURATION, ease: "linear", times },
    x,
    y,
  };
};
