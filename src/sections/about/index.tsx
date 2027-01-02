// Component
import { AboutParagraph } from "components/aboutParagraph";
import { Inspector } from "components/inspector";
import { ConsolePanel } from "components/inspector/components/console";
import { ElementsPanel } from "components/inspector/components/elements";
import { NetworkPanel } from "components/inspector/components/network";

// Data
import { aboutData } from "data/about";
import { inspectorData } from "data/inspector";

export const AboutSection: React.FC = () => {
  return (
    <div className="grid items-center gap-6.5 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
      <div className="flex flex-col gap-3.5">
        {aboutData.paragraphs.map(({ id, ...paragraph }) => (
          <AboutParagraph key={id} {...paragraph} />
        ))}
      </div>

      <Inspector
        tabs={[
          {
            id: "elements",
            label: "Elements",
            renderPanel: () => <ElementsPanel {...inspectorData.elements} />,
          },
          {
            id: "console",
            label: "Console",
            renderPanel: () => <ConsolePanel {...inspectorData.console} />,
          },
          {
            id: "network",
            label: "Network",
            renderPanel: (isActive) => (
              <NetworkPanel {...inspectorData.network} isActive={isActive} />
            ),
          },
        ]}
      />
    </div>
  );
};
