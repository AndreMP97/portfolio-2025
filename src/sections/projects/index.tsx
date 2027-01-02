// Component
import { ProjectCard } from "components/projectCard";

// Data
import { projectsData } from "data/projects";

export const ProjectsSection: React.FC = () => {
  return (
    <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5 md:gap-7">
      {projectsData.map(({ id, props }) => (
        <ProjectCard key={id} {...props} />
      ))}
    </ul>
  );
};
