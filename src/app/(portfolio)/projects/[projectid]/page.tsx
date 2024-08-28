"use client";
import React from "react";
import { useGetProjById } from "@/hooks/useGetProjById";
import ProjectCardSkeleton from "../_components/loading";
import ProjectCard from "../../_components/project-card";
import { SectionHeadWithBtn } from "@/components/common/section-head";
import { HiOutlineRocketLaunch } from "react-icons/hi2";
import TagsWithIcons from "@/components/common/tech-icons-for-tags";
import { formatDate } from "@/utils/functions/common/format-date";
import ButtonWithLink from "@/components/common/btn-with-link";
import { LuHeart } from "react-icons/lu";
import { PiCurrencyDollarBold, PiGithubLogo, PiGlobe } from "react-icons/pi";

export default function ProjectById({
  params,
}: {
  params: { projectid: string };
}) {
  const { data: project, isLoading } = useGetProjById(params.projectid);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <ProjectCardSkeleton />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-gray-500">Project not found.</p>
      </div>
    );
  }
  const formattedDate = formatDate(project.publishingDate);

  return (
    <div className="w-full">
      <SectionHeadWithBtn
        title={project.projectName}
        description={project.projectDesc}
        icon={<HiOutlineRocketLaunch strokeWidth={1.5} />}
        href="projects"
        btnText="All Projects"
      />
      <div className="flex w-full flex-col items-start justify-center gap-14 md:flex-row md:items-center md:justify-start">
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
        <div className="flex w-full max-w-[470px] flex-col items-start justify-start space-y-8 p-4">
          <div className="flex w-full items-start justify-between gap-4">
            <TagsWithIcons tags={project.tags} forProjectCard={true} />
            <h6 className="text-sm font-thin text-primary-foreground">
              {formattedDate}
            </h6>
          </div>

          <div className="flex w-full items-center justify-between gap-4">
            {/* <div className="flex w-full items-center justify-between gap-4 md:flex-col"> */}
            <ButtonWithLink
              className="flex w-full flex-row-reverse items-center justify-center gap-1 rounded-[8px] border-[0.2px] border-border px-2 py-[10px] text-sm font-[500] text-primary hover:bg-muted-foreground"
              href={project.githubLink}
              btnText="Github"
              newTab={true}
              icon={<PiGithubLogo className="ml-1 h-5 w-5" strokeWidth={2} />}
            />
            <ButtonWithLink
              className="flex w-full flex-row-reverse items-center justify-center gap-1 rounded-[8px] border-[0.2px] border-border px-2 py-[10px] text-sm font-[500] text-primary hover:bg-muted-foreground"
              href={project.liveLink}
              btnText="See Live"
              newTab={true}
              icon={<PiGlobe className="ml-1 h-5 w-5" strokeWidth={2} />}
            />
          </div>

          {project.isPaid ? (
            <ButtonWithLink
              className="flex w-full flex-row-reverse items-center justify-center gap-1 rounded-[8px] border-[0.2px] border-border px-2 py-[10px] text-sm font-[500] text-primary hover:bg-muted-foreground"
              href={project.liveLink}
              btnText={`Buy at - ${project.newPrice}`}
              newTab={true}
              icon={
                <PiCurrencyDollarBold className="h-3 w-3" strokeWidth={2} />
              }
            />
          ) : (
            <ButtonWithLink
              className="flex w-full flex-row-reverse items-center justify-center gap-1 rounded-[8px] border-[0.2px] border-border px-2 py-[10px] text-sm font-[500] text-primary hover:bg-muted-foreground"
              href={project.liveLink}
              btnText="Like Project"
              newTab={true}
              icon={<LuHeart className="ml-1 h-5 w-5" strokeWidth={2} />}
            />
          )}
        </div>
      </div>
    </div>
  );
}
