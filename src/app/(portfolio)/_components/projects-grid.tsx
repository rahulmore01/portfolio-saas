import { PanelsTopLeft } from "lucide-react";
import ProjectCard from "./project-card";
import { TextBlock } from "@/components/common/text-block";
import { IoCheckmarkDoneCircleOutline } from "react-icons/io5";
import { IoConstructOutline } from "react-icons/io5";
import { SiBuymeacoffee } from "react-icons/si";

interface ProjectData {
  id: string;
  projectName: string;
  projectDesc: string;
  tags: string[];
  githubLink: string;
  liveLink: string;
  demoVideoLink: string;
  likes: number;
  thumbnailLink: string;
  isPaid: boolean;
  oldPrice: string;
  newPrice: string;
  isCompleted: boolean;
  publishingDate: Date;
}

export function CompletedProjectsGrid({
  completedProjectsData,
}: {
  completedProjectsData: ProjectData[];
}) {
  return (
    <div className="mb-14 flex flex-col">
      <TextBlock
        className="my-10"
        title="Completed Projects"
        description="Worked on some cool ideas that I feel can add value to people's lives. This is also another way to gain knowledge for me."
        icon={<IoCheckmarkDoneCircleOutline strokeWidth={1.5} />}
        href="projects"
        btnText="Projects"
      />

      <div className="grid gap-x-10 gap-y-40 sm:grid-cols-2">
        {completedProjectsData.map((project) => (
          <ProjectCard
            key={project.id}
            id={project.id}
            projectName={project.projectName}
            projectDesc={project.projectDesc}
            tags={project.tags}
            githubLink={project.githubLink}
            liveLink={project.liveLink}
            demoVideoLink={project.demoVideoLink}
            likes={project.likes}
            thumbnailLink={project.thumbnailLink}
            isPaid={project.isPaid}
            oldPrice={project.oldPrice}
            newPrice={project.newPrice}
            isCompleted={project.isCompleted}
            publishingDate={project.publishingDate}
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
    <div className="mb-14 flex w-full flex-col gap-14">
      <TextBlock
        title="Projects in making..."
        description="Working on some cool ideas that I feel can add value to people's lives. This is also another way to gain knowledge for me."
        icon={
          <IoConstructOutline
            strokeWidth={1.5}
            className="h-4 w-4 sm:h-5 sm:w-5"
          />
        }
        href="/projects"
        btnText="Projects"
      />

      <div className="grid w-full gap-x-10 gap-y-40 sm:grid-cols-2">
        {currentProjectsData.map((project) => (
          <ProjectCard
            key={project.id}
            id={project.id}
            projectName={project.projectName}
            projectDesc={project.projectDesc}
            tags={project.tags}
            githubLink={project.githubLink}
            liveLink={project.liveLink}
            demoVideoLink={project.demoVideoLink}
            likes={project.likes}
            thumbnailLink={project.thumbnailLink}
            isPaid={project.isPaid}
            oldPrice={project.oldPrice}
            newPrice={project.newPrice}
            isCompleted={project.isCompleted}
            publishingDate={project.publishingDate}
          />
        ))}
      </div>
    </div>
  );
}

export function PremiumProjectsGrid({
  premiumProjectsData,
}: {
  premiumProjectsData: ProjectData[];
}) {
  return (
    <div className="flex flex-col">
      <TextBlock
        title="Products To sell"
        description="Working on some cool ideas that I feel can add value to people's lives. This is also another way to gain knowledge for me."
        icon={
          <SiBuymeacoffee strokeWidth={1.5} className="h-4 w-4 sm:h-5 sm:w-5" />
        }
        href="/projects"
        btnText="Projects"
      />
      <div className="my-10">
        <h2 className="text-xl font-semibold">Buy a Project</h2>
        <h6 className="text-sm text-gray-600">
          Subtitle goes here one line, Lorem ipsum dolor sit amet.
        </h6>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {premiumProjectsData.map((project) => (
          <ProjectCard
            key={project.id}
            id={project.id}
            projectName={project.projectName}
            projectDesc={project.projectDesc}
            tags={project.tags}
            githubLink={project.githubLink}
            liveLink={project.liveLink}
            demoVideoLink={project.demoVideoLink}
            likes={project.likes}
            thumbnailLink={project.thumbnailLink}
            isPaid={project.isPaid}
            oldPrice={project.oldPrice}
            newPrice={project.newPrice}
            isCompleted={project.isCompleted}
            publishingDate={project.publishingDate}
          />
        ))}
      </div>
    </div>
  );
}
