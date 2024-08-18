"use client";
import React from "react";
import Link from "next/link";
import { checkRole } from "@/utils/auth/roles";
import { useGetAllProjects } from "@/hooks/useGetAllProjects";
import ProjectCard from "../_components/project-card";

export default function ProjectPage() {
  const { data: projectsData } = useGetAllProjects();
  console.log("🚀 ~ ProjectPage ~ projectsData:", projectsData);

  return (
    <div className="w-full">
      <div className="w-full flex justify-end mt-20">
        <Link href="/cms/projects/create">Create</Link>
      </div>
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed shadow-sm">
        <div>
          {checkRole("admin") && (
            <button className="text-red-500 bg-yellow-500">
              create projects
            </button>
          )}
        </div>
        <div className="flex flex-col items-center text-center">
          {!projectsData?.length ? (
            <>
              <h3 className="text-2xl font-bold tracking-tight">
                You have no projects
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                Projects will show here once you&apos;ve created them
              </p>
            </>
          ) : (
            <div className="grid sm:grid-cols-3 gap-4 mx-auto">
              {projectsData.map((project) => (
                <ProjectCard
                  key={project.id} // Pass the id for unique identification
                  id={project.id} // Pass the id for unique identification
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
          )}
        </div>
      </div>
    </div>
  );
}
