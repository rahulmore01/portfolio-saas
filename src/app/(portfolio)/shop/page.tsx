"use client";
import { PremiumProjectsGrid } from "../_components/projects-grid";
import { useGetAllProjects } from "@/hooks/useGetAllProjects";

export default function Shop() {
  const { data: projectsData } = useGetAllProjects();

  const premiumProjectsData =
    projectsData?.filter((project) => project.isPaid) || [];

  return (
    <section className="flex h-[80vh] flex-col">
      {premiumProjectsData.length ? (
        <PremiumProjectsGrid premiumProjectsData={premiumProjectsData} />
      ) : (
        <p className="text-sm text-muted-foreground">
          No premium projects found.
        </p>
      )}
    </section>
  );
}
