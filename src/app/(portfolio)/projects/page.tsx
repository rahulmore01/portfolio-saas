"use client";
import React from "react";
import { useGetAllProjects } from "@/hooks/useGetAllProjects";
import {
  CompletedProjectsGrid,
  CurrentProjectsGrid,
} from "../_components/projects-grid";
import { SpacedSaperator } from "../_components/ui/saperator";

export default function ProjectPage() {
  const { data: projectsData, isLoading: isLoadingProjectsData } =
    useGetAllProjects();
  const currentProjectsData =
    projectsData?.filter((project) => !project.isCompleted) || [];
  const completedProjectsData =
    projectsData?.filter((project) => project.isCompleted) || [];
  return (
    <div className="mb-14 w-full space-y-14">
      {/*  mb-14 & space-y-14 because absolute div is taking extra space */}
      <div className="flex flex-col">
        <CurrentProjectsGrid
          currentProjectsData={currentProjectsData}
          isLoading={isLoadingProjectsData}
        />
      </div>
      <SpacedSaperator />
      <div className="flex flex-col">
        <CompletedProjectsGrid
          completedProjectsData={completedProjectsData}
          isLoading={isLoadingProjectsData}
        />
      </div>
      <SpacedSaperator />
    </div>
  );
}
