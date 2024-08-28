"use client";
import React from "react";
import { CompletedProjectsGrid } from "../_components/projects-grid";
import { SpacedSaperator } from "../_components/ui/saperator";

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
interface ProjectPageProps {
  completedProjectsData: ProjectData[];
  isLoadingProjectsData: boolean;
}

export default function ProjectsPage({
  completedProjectsData,
  isLoadingProjectsData,
}: ProjectPageProps) {
  return (
    <div className="w-full">
      {/*  pb-10 & space-y-14 because absolute div is taking extra space */}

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
