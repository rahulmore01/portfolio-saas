"use client";
import React from "react";
import BlogsGrid from "../_components/blogs-grid";
import TechStackCard from "../_components/tech-stack-card";
import { useGetAllBlogs } from "@/hooks/useGetAllBlogs";
import { useGetAllTechStacks } from "@/hooks/useGetAllTechStacks";
import { useGetAdminProfile } from "@/hooks/useGetAdminProfile";
import { Layers } from "lucide-react";
import ShimmerBtnWrapper from "../_components/buttons/shimmer-btn";
import { useGetAllRecommendations } from "@/hooks/useGetAllRecommendations";
import { RecommendationsGrid } from "../_components/grids/recom-grid";
import { CTA } from "../_components/cta";
import { truncateStringAfterWords } from "@/utils/functions/common/truncate-string-after-words";
import { SectionHeadWithBtn } from "@/components/common/section-head";
import { SpacedSaperator } from "../_components/ui/saperator";
import { CurrentProjectsGrid } from "../_components/projects-grid";
import { useGetAllProjects } from "@/hooks/useGetAllProjects";
import ProjectsPage from "../projects/projects";

export default function Profile() {
  const { data: adminData } = useGetAdminProfile();

  const { data: blogsData } = useGetAllBlogs();
  const { data: techStackData } = useGetAllTechStacks();
  const { data: recommendationData } = useGetAllRecommendations();
  const { data: projectsData, isLoading: isLoadingProjectsData } =
    useGetAllProjects();

  const currentProjectsData =
    projectsData?.filter((project) => !project.isCompleted) || [];

  const firstTwoBlogsData = blogsData ? blogsData.slice(0, 2) : [];

  const favouriteTechStacks =
    techStackData?.filter((ts) => ts.techStackTags.includes("favourite")) || [];

  const completedProjectsData =
    projectsData?.filter((project) => project.isCompleted) || [];

  // Create a temporary array to hold only the desired completed projects
  const desiredCompletedProjects = [
    "66c0ddc321868a6bfe0dd93d",
    "66cea1574d9fbd91607f6bfe",
  ];

  const selectedCompletedProjectsData = completedProjectsData.filter(
    (project) => desiredCompletedProjects.includes(project.id),
  );

  return (
    <div className="flex h-full w-full flex-col space-y-14">
      <div>
        <ShimmerBtnWrapper />
        {
          <>
            <div className="hidden md:block">
              <SectionHeadWithBtn
                title="Welcome to my space"
                description={adminData?.adminBio || ""}
                icon={null}
                href="/about"
                btnText="About"
              />
            </div>
            <div className="md:hidden">
              <SectionHeadWithBtn
                title="Welcome to my space"
                description={truncateStringAfterWords(
                  adminData?.adminBio || "",
                  30,
                )}
                icon={null}
                href="/about"
                btnText="About"
              />
            </div>
          </>
        }
      </div>
      <div className="flex flex-col">
        <CurrentProjectsGrid
          currentProjectsData={currentProjectsData}
          isLoading={isLoadingProjectsData}
        />
      </div>
      <SpacedSaperator />
      <ProjectsPage
        completedProjectsData={selectedCompletedProjectsData}
        isLoadingProjectsData={isLoadingProjectsData}
      />

      <div className="flex flex-col">
        {blogsData?.length ? (
          <BlogsGrid blogsData={firstTwoBlogsData} />
        ) : (
          <p className="text-sm text-muted-foreground">No blog found.</p>
        )}
      </div>
      <SpacedSaperator />
      <div>
        {/* dont touch this */}
        <SectionHeadWithBtn
          title="My Preferred Tech Stack"
          description="These are the programming technologies I trust and frequently use to build robust and scalable web applications. Each tool in my tech stack is chosen for its reliability and effectiveness."
          icon={<Layers strokeWidth={1.5} className="h-4 w-4 sm:h-5 sm:w-5" />}
          href="/tech-stack"
          btnText="Tech-Stack"
        />

        <div className="vs:grid-cols-2 grid w-full grid-cols-4 gap-4 gap-x-4 sm:gap-x-12 md:grid-cols-3 lg:grid-cols-4">
          {favouriteTechStacks.map((ts) => (
            <TechStackCard key={ts.id} {...ts} />
          ))}
        </div>
      </div>
      <SpacedSaperator />
      <div className="flex w-full flex-col">
        {recommendationData?.length ? (
          <RecommendationsGrid recommendationData={recommendationData} />
        ) : (
          <p className="text-sm text-muted-foreground">
            No recommendation found.
          </p>
        )}
      </div>
      <SpacedSaperator />
      <CTA />
      <SpacedSaperator />
    </div>
  );
}
