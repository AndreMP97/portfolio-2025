import { create } from "zustand";

// Time between the end of the loading and the first entrance animations
const CAN_ANIMATE_DELAY = 380;

type TLoadingStore = {
  canAnimate: boolean;
  hasLogoLanded: boolean;
  isLoading: boolean;
  isPageReady: boolean;
  setHasLogoLanded: (hasLogoLanded: boolean) => void;
  setIsLoading: (isLoading: boolean) => void;
  setIsPageReady: (isPageReady: boolean) => void;
  skipLoading: () => void;
};

export const useLoadingStore = create<TLoadingStore>((set) => ({
  canAnimate: false,
  hasLogoLanded: false,
  isLoading: true,
  isPageReady: false,
  setHasLogoLanded: (hasLogoLanded) => set({ hasLogoLanded }),
  setIsLoading: (isLoading) =>
    set(() => {
      if (!isLoading) {
        setTimeout(() => {
          set({ canAnimate: true });
        }, CAN_ANIMATE_DELAY);

        return { isLoading: false };
      }

      return { canAnimate: false, hasLogoLanded: false, isLoading: true };
    }),
  setIsPageReady: (isPageReady) => set({ isPageReady }),
  skipLoading: () =>
    set({ canAnimate: true, hasLogoLanded: true, isLoading: false }),
}));
