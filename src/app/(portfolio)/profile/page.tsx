"use client";
import React from "react";
import BlogsGrid from "../_components/blogs-grid";
import { CTA } from "../_components/cta";
import TechStackCard from "../_components/tech-stack-card";
import {
  CompletedProjectsGrid,
  CurrentProjectsGrid,
} from "../_components/projects-grid";
import { useGetAllBlogs } from "@/hooks/useGetAllBlogs";
import { useGetAllTechStacks } from "@/hooks/useGetAllTechStacks";
import { useGetAllProjects } from "@/hooks/useGetAllProjects";
import Recommendations from "../recommendations/page";
import { AnimatedShinyTextWrapper } from "../_components/ui/animated-shiney-text-wrapper";
import { ErrorBoundary } from "react-error-boundary";
import { useGetAdminProfile } from "@/hooks/useGetAdminProfile";
import Link from "next/link";
import { ArrowBigRight, ChevronRight } from "lucide-react";
import ShimmerButton from "@/components/magicui/shimmer-button";
import { TextBlock } from "@/components/common/text-block";
import { PiMediumLogoBold } from "react-icons/pi";

export default function Profile() {
  const { data: adminData } = useGetAdminProfile();
  const { data: projectsData } = useGetAllProjects();

  const { data: blogsData } = useGetAllBlogs();
  const { data: techStackData } = useGetAllTechStacks();

  const currentProjectsData =
    projectsData?.filter((project) => !project.isCompleted) || [];
  console.log("🚀 ~ Profile ~ currentProjectsData:", currentProjectsData);

  const completedProjectsData =
    projectsData?.filter((project) => project.isCompleted) || [];

  const firstTwoBlogsData = blogsData ? blogsData.slice(0, 2) : [];

  const favouriteTechStacks =
    techStackData?.filter((ts) => ts.techStackTags.includes("favourite")) || [];

  return (
    <div className="flex h-full w-full flex-col space-y-14">
      {/* <AnimatedShinyTextWrapper /> */}
      {/* <ShimmerButton className="mb-4 shadow-2xl">
          <span className="text-vsm flex items-center justify-center gap-2 whitespace-pre-wrap text-center font-mukta font-light leading-none tracking-tight text-white dark:from-white dark:to-slate-900/10">
            <div className="h-2 w-2 rounded-full bg-green-400"></div>
            Open to Work
          </span>
        </ShimmerButton> */}
      <TextBlock
        title="Welcome to my space"
        description={adminData?.adminBio || ""} // Safely pass the bio as a string
        icon={<PiMediumLogoBold strokeWidth={1.5} />}
        href="/about"
        btnText="About"
      />
      <div className="flex flex-col">
        {currentProjectsData.length ? (
          <CurrentProjectsGrid currentProjectsData={currentProjectsData} />
        ) : (
          <p className="text-sm text-muted-foreground">
            No current projects found.
          </p>
        )}
      </div>

      <div className="flex flex-col">
        {completedProjectsData.length ? (
          <CompletedProjectsGrid
            completedProjectsData={completedProjectsData}
          />
        ) : (
          <p className="text-sm text-muted-foreground">
            No completed projects found.
          </p>
        )}
      </div>
      <div className="flex flex-col">
        {blogsData?.length ? (
          <BlogsGrid blogsData={firstTwoBlogsData} />
        ) : (
          <p className="text-sm text-muted-foreground">No blog found.</p>
        )}
      </div>

      {/* <div className="rounded-lg bg-gray-100 p-6 shadow-md">
        <header className="mb-6">
          <h2 className="text-2xl font-bold">Favourite Stack</h2>
          <h5 className="text-gray-600">
            Programming tech stack for building web apps that I use
          </h5>
        </header>
        <div className="flex flex-col">
          {favouriteTechStacks.length ? (
            <div className="grid gap-4 sm:grid-cols-3">
              {favouriteTechStacks.map((ts) => (
                <TechStackCard key={ts.id} {...ts} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No favourite tech stacks found.
            </p>
          )}
        </div>
      </div> */}

      {/* <div>
        <Recommendations />
      </div> */}

      {/* <div>
        <CTA />
      </div> */}
    </div>
  );
}
