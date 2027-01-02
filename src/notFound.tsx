import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Framer-motion
import { MotionConfig } from "framer-motion";

// Components
import { NotFoundPage } from "layout/notFoundPage";

// Styles
import "./index.css";

// Zustand Store
import { useLoadingStore } from "stores/loadingStore";

// This page has no splash screen
useLoadingStore.getState().skipLoading();

const rootEl = document.getElementById("root");
if (rootEl) {
  const root = createRoot(rootEl);
  root.render(
    <StrictMode>
      <MotionConfig reducedMotion="user">
        <NotFoundPage />
      </MotionConfig>
    </StrictMode>,
  );
}
