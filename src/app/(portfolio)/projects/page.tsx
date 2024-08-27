"use client";
import React from "react";
import { useGetAllProjects } from "@/hooks/useGetAllProjects";
import {
  CompletedProjectsGrid,
  CurrentProjectsGrid,
} from "../_components/projects-grid";
import { SpacedSaperator } from "../_components/ui/saperator";

export default function ProjectPage() {
  const { data: projectsData } = useGetAllProjects();
  const currentProjectsData =
    projectsData?.filter((project) => !project.isCompleted) || [];
  const completedProjectsData =
    projectsData?.filter((project) => project.isCompleted) || [];
  return (
    <div className="mb-14 w-full space-y-14">
      {/*  mb-14 & space-y-14 because absolute div is taking extra space */}
      <div className="flex flex-col">
        {currentProjectsData.length ? (
          <CurrentProjectsGrid currentProjectsData={currentProjectsData} />
        ) : (
          <p className="text-sm text-muted-foreground">
            No current projects found.
          </p>
        )}
      </div>
      <SpacedSaperator />
      <div className="flex flex-col">
        {completedProjectsData.length ? (
          <CompletedProjectsGrid
            completedProjectsData={completedProjectsData}
          />
        ) : (
          <p className="text-sm text-muted-foreground">
            No completed projects found.
          </p>
        )}
      </div>
      <SpacedSaperator />
    </div>
  );
}
