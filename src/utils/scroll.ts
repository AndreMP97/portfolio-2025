const isPageReload = () => {
  const [navigation] = performance.getEntriesByType("navigation");

  return (
    navigation instanceof PerformanceNavigationTiming &&
    navigation.type === "reload"
  );
};

/**
 * Starts at the top after a reload, even when a section link was clicked
 * before. Otherwise it goes to the section of the hash, because the sections
 * don't exist yet when the browser looks for it.
 */
export const setInitialScroll = () => {
  const { hash, pathname, search } = window.location;

  if (isPageReload()) {
    history.replaceState(history.state, "", pathname + search);
    window.scrollTo({ behavior: "instant", top: 0 });
    return;
  }

  if (hash.length > 1) {
    document
      .getElementById(hash.slice(1))
      ?.scrollIntoView({ behavior: "instant" });
  }
};
