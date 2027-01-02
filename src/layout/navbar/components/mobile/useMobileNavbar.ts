import { useEffect, useMemo } from "react";

export const useMobileNavbar = (isOpen: boolean, onClose: () => void) => {
  const motionProps = useMemo(
    () => ({
      animate: "visible",
      exit: "exit",
      initial: "hidden",
    }),
    [],
  );

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return { motionProps };
};
