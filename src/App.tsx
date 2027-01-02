// Framer-motion
import { MotionConfig } from "framer-motion";

// Components
import { Loader } from "layout/loader";
import { PageLayout } from "layout/pageLayout";
import { Navbar } from "layout/navbar";
import { Footer } from "layout/footer";

// Hooks
import { useSetup } from "hooks/useSetup";

// Providers
import { BreakpointProvider } from "providers/breakpointProvider";

const App = () => {
  const { mountKey } = useSetup();

  return (
    <MotionConfig reducedMotion="user">
      <BreakpointProvider key={mountKey}>
        <div className="bg-navy-blue font-space-grotesk text-lavender-blue relative flex min-h-svh flex-col overflow-x-clip">
          <Navbar />
          <PageLayout />
          <Footer />
          <Loader />
        </div>
      </BreakpointProvider>
    </MotionConfig>
  );
};

export default App;
