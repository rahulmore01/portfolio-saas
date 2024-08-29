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
import { motion } from "framer-motion";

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

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex h-full w-full flex-col space-y-14">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.6 }}
      >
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
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <CurrentProjectsGrid
          currentProjectsData={currentProjectsData}
          isLoading={isLoadingProjectsData}
        />
      </motion.div>

      <SpacedSaperator />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <ProjectsPage
          completedProjectsData={selectedCompletedProjectsData}
          isLoadingProjectsData={isLoadingProjectsData}
        />
      </motion.div>

      <SpacedSaperator />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        {blogsData?.length ? (
          <BlogsGrid blogsData={firstTwoBlogsData} />
        ) : (
          <p className="text-sm text-muted-foreground">No blog found.</p>
        )}
      </motion.div>

      <SpacedSaperator />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <SectionHeadWithBtn
          title="My Preferred Tech Stack"
          description="These are the programming technologies I trust and frequently use to build robust and scalable web applications. Each tool in my tech stack is chosen for its reliability and effectiveness."
          icon={<Layers strokeWidth={1.5} className="h-4 w-4 sm:h-5 sm:w-5" />}
          href="/tech-stack"
          btnText="Tech-Stack"
        />

        <div className="vs:grid-cols-2 grid w-full grid-cols-4 gap-4 gap-x-4 sm:gap-x-12 md:grid-cols-3 lg:grid-cols-4">
          {favouriteTechStacks.map((ts, index) => (
            <motion.div
              key={ts.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <TechStackCard {...ts} />
            </motion.div>
          ))}
        </div>
      </motion.div>

      <SpacedSaperator />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.6, delay: 1.0 }}
      >
        <div className="flex w-full flex-col">
          {recommendationData?.length ? (
            <RecommendationsGrid recommendationData={recommendationData} />
          ) : (
            <p className="text-sm text-muted-foreground">
              No recommendation found.
            </p>
          )}
        </div>
      </motion.div>

      <SpacedSaperator />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.6, delay: 1.2 }}
      >
        <CTA />
      </motion.div>

      <SpacedSaperator />
    </div>
  );
}
