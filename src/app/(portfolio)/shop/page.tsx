"use client";
import { PremiumProjectsGrid } from "../_components/projects-grid";
import { useGetAllProjects } from "@/hooks/useGetAllProjects";
import { SpacedSaperator } from "../_components/ui/saperator";

export default function Shop() {
  const { data: projectsData } = useGetAllProjects();

  const premiumProjectsData =
    projectsData?.filter((project) => project.isPaid) || [];

  return (
    <div className="mb-14 w-full space-y-14">
      <section className="flex flex-col">
        {premiumProjectsData.length ? (
          <PremiumProjectsGrid premiumProjectsData={premiumProjectsData} />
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
