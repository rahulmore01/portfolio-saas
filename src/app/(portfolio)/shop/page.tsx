"use client";
import { PremiumProjectsGrid } from "../_components/projects-grid";
import { useGetAllProjects } from "@/hooks/useGetAllProjects";

export default function CompletedProjectsPage() {
  const { data: projectsData } = useGetAllProjects();

  const premiumProjectsData =
    projectsData?.filter((project) => project.isPaid) || [];
  return (
    <section className="w-full max-w-[600px]">
      <PremiumProjectsGrid premiumProjectsData={premiumProjectsData} />
    </section>
  );
}
