import ProjectCard from "./project-card";

interface ProjectData {
  projectName: string;
  projectDesc: string;
  tags: string[];
  createdAt: string;
  demoVideoLink: string;
  githubLink: string;
  liveLink: string;
  likes: number;
  thumbnailLink: string;
  paid?: boolean; // Add the `?` if these fields are optional
  oldPrice?: number;
  newPrice?: number;
  isCompleted: boolean;
}
export function CompletedProjectsGrid({
  completedProjectsData,
}: {
  completedProjectsData: ProjectData[];
}) {
  return (
    <div className="flex flex-col">
      <div className="my-10">
        <h2 className="text-xl font-semibold">Completed Projects</h2>
        <h6 className="text-sm text-gray-600">
          Subtitle goes here one line, Lorem ipsum dolor sit amet.
        </h6>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {completedProjectsData.map((project, index) => (
          <ProjectCard
            key={index}
            projectName={project.projectName}
            projectDesc={project.projectDesc}
            tags={project.tags}
            githubLink={project.githubLink}
            liveLink={project.liveLink}
            demoVideoLink={project.demoVideoLink}
            likes={project.likes}
            thumbnailLink={project.thumbnailLink}
            paid={project.paid}
            oldPrice={project.oldPrice}
            newPrice={project.newPrice}
            isCompleted={project.isCompleted}
          />
        ))}
      </div>
    </div>
  );
}

export function CurrentProjectsGrid({
  currentProjectsData,
}: {
  currentProjectsData: ProjectData[];
}) {
  return (
    <div className="flex flex-col">
      <div className="my-10">
        <h2 className="text-xl font-semibold">Completed Projects</h2>
        <h6 className="text-sm text-gray-600">
          Subtitle goes here one line, Lorem ipsum dolor sit amet.
        </h6>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {currentProjectsData.map((project, index) => (
          <ProjectCard
            key={index}
            projectName={project.projectName}
            projectDesc={project.projectDesc}
            tags={project.tags}
            githubLink={project.githubLink}
            liveLink={project.liveLink}
            demoVideoLink={project.demoVideoLink}
            likes={project.likes}
            thumbnailLink={project.thumbnailLink}
            paid={project.paid}
            oldPrice={project.oldPrice}
            newPrice={project.newPrice}
            isCompleted={project.isCompleted}
          />
        ))}
      </div>
    </div>
  );
}
// paid project for sell in shop
export function PremiumProjectsGrid({
  premiumProjectsData,
}: {
  premiumProjectsData: ProjectData[];
}) {
  return (
    <div className="flex flex-col">
      <div className="my-10">
        <h2 className="text-xl font-semibold">Buy a project</h2>
        <h6 className="text-sm text-gray-600">
          Subtitle goes here one line, Lorem ipsum dolor sit amet.
        </h6>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {premiumProjectsData.map((project, index) => (
          <ProjectCard
            key={index}
            projectName={project.projectName}
            projectDesc={project.projectDesc}
            tags={project.tags}
            githubLink={project.githubLink}
            liveLink={project.liveLink}
            demoVideoLink={project.demoVideoLink}
            likes={project.likes}
            thumbnailLink={project.thumbnailLink}
            paid={project.paid}
            oldPrice={project.oldPrice}
            newPrice={project.newPrice}
            isCompleted={project.isCompleted}
          />
        ))}
      </div>
    </div>
  );
}
