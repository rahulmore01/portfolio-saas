"use client";
import React from "react";
import BlogsGrid from "../_components/blogs-grid";
import { Recommendations } from "../_components/recomendations";
import { CTA } from "../_components/cta";
import TechStackCard from "../_components/tech-stack-card";
import {
  CompletedProjectsGrid,
  CurrentProjectsGrid,
} from "../_components/projects-grid";
import { useGetAllBlogs } from "@/hooks/useGetAllBlogs";
import { useGetAllTechStacks } from "@/hooks/useGetAllTechStacks";
import { useGetAllProjects } from "@/hooks/useGetAllProjects";

export default function Profile() {
  const { data: projectsData } = useGetAllProjects();
  const { data: blogsData } = useGetAllBlogs();
  const { data: techStackData } = useGetAllTechStacks();

  // Filter projects into current and completed based on `isCompleted`
  const currentProjectsData =
    projectsData?.filter((project) => !project.isCompleted) || [];
  // console.log("🚀 ~ Profile ~ currentProjectsData:", projectsData);

  const completedProjectsData =
    projectsData?.filter((project) => project.isCompleted) || [];

  const firstTwoBlogsData = blogsData ? blogsData.slice(0, 2) : [];

  // Filter tech stack data to include only items with 'favourite' tag
  const favouriteTechStacks =
    techStackData?.filter((ts) => ts.techStackTags.includes("favourite")) || [];

  return (
    <div className="mx-auto flex h-full w-full flex-col">
      <div className="border-b pb-4">
        <h3 className="text-sm">Hi, welcome to my digital space</h3>

        <p className="text-lg">
          I am Rahul, I believe in delivering digital experiences with next
          level user experience and ease.
        </p>
      </div>

      <div className="my-8 flex flex-col overflow-y-auto">
        <h2 className="text-xl font-semibold">Current Projects</h2>
        <div className="me mt-4 grid grid-cols-2 gap-4">
          {currentProjectsData.length ? (
            <CurrentProjectsGrid currentProjectsData={currentProjectsData} />
          ) : (
            <p className="text-sm text-muted-foreground">
              No current projects found.
            </p>
          )}
        </div>
      </div>

      <div className="mb-8 flex flex-col">
        <div className="mt-4 grid grid-cols-2 gap-4">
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
      </div>

      <div className="flex flex-col items-center text-center">
        {!blogsData?.length ? (
          <>
            <h3 className="text-2xl font-bold tracking-tight">
              You have no documents
            </h3>
            <p className="mb-3 text-sm text-muted-foreground">
              Documents will show here once you&apos;ve created documents
            </p>
          </>
        ) : (
          <BlogsGrid blogsData={firstTwoBlogsData} />
        )}
      </div>

      <div className="rounded-lg bg-gray-100 p-6 shadow-md">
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
      </div>

      <div>
        <Recommendations />
      </div>

      <div>
        <CTA />
      </div>
    </div>
  );
}
