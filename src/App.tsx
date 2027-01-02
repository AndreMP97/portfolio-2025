// Framer-motion
import { MotionConfig } from "framer-motion";

// Components
import { HomePage } from "layout/homePage";
import { NotFoundPage } from "layout/notFoundPage";

// The website has a single page, so any other path doesn't exist
const HOME_PATHS = ["/", "/index.html"];

const App = () => {
  const isHomePage = HOME_PATHS.includes(window.location.pathname);

  return (
    <MotionConfig reducedMotion="user">
      {isHomePage ? <HomePage /> : <NotFoundPage />}
    </MotionConfig>
  );
};

export default App;
