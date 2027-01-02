// Component
import { ExperienceCard } from "components/experienceCard";

// Data
import { experienceData } from "data/experience";

export const ExperienceSection: React.FC = () => {
  return (
    <ol>
      {experienceData.map(({ id, props }) => (
        <ExperienceCard key={id} {...props} />
      ))}
    </ol>
  );
};
