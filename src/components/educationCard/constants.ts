import { Variants } from "framer-motion";
import { fadeUp } from "utils/animations";

export interface IEducationCardAnimations {
  container: Variants;
}

export const educationCardAnimations: IEducationCardAnimations = {
  container: fadeUp(0.6, 30),
};
