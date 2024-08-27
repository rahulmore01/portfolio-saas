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
      <section className="flex flex-col">
        {premiumProjectsData.length ? (
          <PremiumProjectsGrid
            premiumProjectsData={premiumProjectsData}
            isLoading={isLoadingProjectsData}
          />
        ) : (
          <p className="text-sm text-muted-foreground">
            No premium projects found.
          </p>
        )}
      </section>
      <SpacedSaperator />
    </div>
  );
}
