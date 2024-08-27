import ProjectCard from "./project-card";
import { IoHourglassOutline } from "react-icons/io5";
import { SiBuymeacoffee } from "react-icons/si";
import { HiOutlineRocketLaunch } from "react-icons/hi2";
import {
  SectionHeading,
  SectionHeadWithBtn,
} from "@/components/common/section-head";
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
    <div className="flex flex-col">
      <SectionHeadWithBtn
        className="my-10"
        title="Completed Projects"
        description="Worked on some cool ideas that I feel can add value to people's lives. This is also another way to gain knowledge for me."
        icon={<HiOutlineRocketLaunch strokeWidth={1.5} />}
        href="projects"
        btnText="Projects"
      />

      <div className="grid gap-10 gap-y-24 sm:grid-cols-2">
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
    <div className="flex w-full flex-col gap-14">
      <SectionHeadWithBtn
        title="Currently building..."
        description="Working on some cool ideas that I feel can add value to people's lives. This is also another way to gain knowledge for me."
        icon={
          <IoHourglassOutline
            strokeWidth={1.5}
            className="h-4 w-4 sm:h-5 sm:w-5"
          />
        }
        href="/projects"
        btnText="Projects"
      />

      <div className="grid w-full gap-10 gap-y-24 sm:grid-cols-2">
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
    <div className="mt-8 flex w-full flex-col gap-14 pb-24">
      {/* <div className="mt-8 grid w-full gap-10 gap-y-24 sm:grid-cols-2"> */}
      <SectionHeading
        title="Shop & Chill"
        description="Working on some cool ideas that I feel can add value to people's lives. This is also another way to gain knowledge for me."
      />

      <div className="grid w-full gap-10 gap-y-24 sm:grid-cols-2">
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
