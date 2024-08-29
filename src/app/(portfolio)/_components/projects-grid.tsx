import ProjectCard from "./project-card";
import ProjectCardSkeleton from "../projects/_components/loading";
import { IoHourglassOutline } from "react-icons/io5";
import { HiOutlineRocketLaunch } from "react-icons/hi2";
import {
  SectionHeading,
  SectionHeadWithBtn,
} from "@/components/common/section-head";
import { motion } from "framer-motion";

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

const animationSettings = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6 },
};

export function CompletedProjectsGrid({
  completedProjectsData,
  isLoading,
}: {
  completedProjectsData?: ProjectData[];
  isLoading: boolean;
}) {
  return (
    <div className="flex flex-col">
      <SectionHeadWithBtn
        title="Completed Projects."
        description="A showcase of the projects I've brought to life, each reflecting a blend of creativity, problem-solving, and dedication. These completed works highlight my journey of turning ideas into tangible solutions that deliver real value and impact."
        icon={<HiOutlineRocketLaunch strokeWidth={1.5} />}
        href="projects"
        btnText="Projects"
      />

      <div className="grid w-full gap-10 gap-y-24 sm:grid-cols-2">
        {isLoading
          ? Array.from({ length: 6 }).map((_, index) => (
              <ProjectCardSkeleton key={index} />
            ))
          : completedProjectsData?.map((project, index) => (
              <motion.div
                key={project.id}
                initial={animationSettings.initial}
                animate={animationSettings.animate}
                transition={{
                  ...animationSettings.transition,
                  delay: index * 0.1,
                }}
              >
                <ProjectCard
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
              </motion.div>
            ))}
      </div>
    </div>
  );
}

export function CurrentProjectsGrid({
  currentProjectsData,
  isLoading,
}: {
  currentProjectsData?: ProjectData[];
  isLoading: boolean;
}) {
  return (
    <div className="flex w-full flex-col">
      <SectionHeadWithBtn
        title="Currently building!"
        description="I'm in the process of developing some exciting ideas that I believe will make a meaningful impact on people's lives. These projects are not just about solving problems but also about creating something that resonates with others."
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
        {isLoading
          ? Array.from({ length: 6 }).map((_, index) => (
              <ProjectCardSkeleton key={index} />
            ))
          : currentProjectsData?.map((project, index) => (
              <motion.div
                key={project.id}
                initial={animationSettings.initial}
                animate={animationSettings.animate}
                transition={{
                  ...animationSettings.transition,
                  delay: index * 0.1,
                }}
              >
                <ProjectCard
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
              </motion.div>
            ))}
      </div>
    </div>
  );
}

export function PremiumProjectsGrid({
  premiumProjectsData,
  isLoading,
}: {
  premiumProjectsData?: ProjectData[];
  isLoading: boolean;
}) {
  return (
    <div className="flex w-full flex-col">
      <SectionHeading
        title="Shop & Chill"
        description="Browse a curated selection of high-quality projects available for purchase. Here you’ll find innovative solutions designed to enhance your business or personal endeavors. Explore our offerings and discover how you can add value and sophistication to your projects with ease."
      />

      <div className="grid w-full gap-10 gap-y-24 sm:grid-cols-2">
        {isLoading
          ? Array.from({ length: 6 }).map((_, index) => (
              <ProjectCardSkeleton key={index} />
            ))
          : premiumProjectsData?.map((project, index) => (
              <motion.div
                key={project.id}
                initial={animationSettings.initial}
                animate={animationSettings.animate}
                transition={{
                  ...animationSettings.transition,
                  delay: index * 0.1,
                }}
              >
                <ProjectCard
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
              </motion.div>
            ))}
      </div>
    </div>
  );
}
