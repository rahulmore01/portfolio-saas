"use client";
import React from "react";
import ProjectPage from "./projects";
import { useGetAllProjects } from "@/hooks/useGetAllProjects";

export default function Projects() {
  const { data: projectsData, isLoading: isLoadingProjectsData } =
    useGetAllProjects();

  const completedProjectsData =
    projectsData?.filter(
      (project) => project.isCompleted && project.isPaid === false,
    ) || [];

  return (
    <>
      <ProjectPage
        completedProjectsData={completedProjectsData}
        isLoadingProjectsData={isLoadingProjectsData}
      />
    </>
  );
}
