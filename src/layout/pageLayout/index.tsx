// Components
import sectionComponents from "@sections";
import { SectionLayout } from "components/sectionLayout";

// Constants
import { sectionsConfig, TSectionKeys } from "config/sections";

export const PageLayout: React.FC = () => {
  return (
    <main className="flex flex-1 flex-col gap-16 pt-20 md:gap-20">
      {Object.entries(sectionsConfig).map(([key, section]) => {
        const Component = sectionComponents[key as TSectionKeys];
        const title = section.showTitle ? section.title : undefined;

        return (
          <SectionLayout
            key={section.id}
            id={section.id}
            isFullWidth={section.isFullWidth}
            title={title}
          >
            <Component />
          </SectionLayout>
        );
      })}
    </main>
  );
};
