"use client";
import { PremiumProjectsGrid } from "../_components/projects-grid";
import { useGetAllProjects } from "@/hooks/useGetAllProjects";
import { SpacedSaperator } from "../_components/ui/saperator";

export default function Shop() {
  const { data: projectsData, isLoading: isLoadingProjectsData } =
    useGetAllProjects();

  const premiumProjectsData =
    projectsData?.filter((project) => project.isPaid) || [];

  return (
    <div className="min-h-[65vh] w-full">
      <div className="flex flex-col">
        <PremiumProjectsGrid
          premiumProjectsData={premiumProjectsData}
          isLoading={isLoadingProjectsData}
        />
      </div>
      <SpacedSaperator />
    </div>
  );
}
