// Components
import { Footer } from "layout/footer";
import { Loader } from "layout/loader";
import { Navbar } from "layout/navbar";
import { PageLayout } from "layout/pageLayout";

// Hooks
import { useSetup } from "hooks/useSetup";

// Providers
import { BreakpointProvider } from "providers/breakpointProvider";

export const HomePage: React.FC = () => {
  const { mountKey } = useSetup();

  return (
    <BreakpointProvider key={mountKey}>
      <div className="bg-navy-blue font-space-grotesk text-lavender-blue relative flex min-h-svh flex-col overflow-x-clip">
        <Navbar />
        <PageLayout />
        <Footer />
        <Loader />
      </div>
    </BreakpointProvider>
  );
};
