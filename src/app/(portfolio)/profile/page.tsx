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

const completedProjectsData = [
  {
    projectName: "Portfolio Website",
    projectDesc:
      "A personal portfolio website to showcase my projects and skills.",
    tags: ["Next.js", "Tailwind CSS", "React", "JavaScript"],
    createdAt: "2024-07-15",
    demoVideoLink: "https://www.youtube.com/watch?v=portfolio_demo",
    githubLink: "https://github.com/username/portfolio-website",
    liveLink: "https://portfolio-username.vercel.app/",
    likes: 150,
    thumbnailLink: "https://via.placeholder.com/150", // Thumbnail link,
    isCompleted: true,
  },
  {
    projectName: "Task Manager App",
    projectDesc:
      "A task management app with features like task creation, deadlines, and priority setting.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    createdAt: "2024-06-20",
    demoVideoLink: "https://www.youtube.com/watch?v=task_manager_demo",
    githubLink: "https://github.com/username/task-manager-app",
    liveLink: "https://taskmanager-username.vercel.app/",
    likes: 230,
    thumbnailLink: "https://via.placeholder.com/150", // Thumbnail link
    isCompleted: true,
  },
];

const currentProjectsData = [
  {
    projectName: "Portfolio Website",
    projectDesc:
      "A personal portfolio website to showcase my projects and skills.",
    tags: ["Next.js", "Tailwind CSS", "React", "JavaScript"],
    createdAt: "2024-07-15",
    demoVideoLink: "https://www.youtube.com/watch?v=portfolio_demo",
    githubLink: "https://github.com/username/portfolio-website",
    liveLink: "https://portfolio-username.vercel.app/",
    likes: 150,
    thumbnailLink: "https://via.placeholder.com/150", // Thumbnail link
    isCompleted: true,
  },
];

export default function Profile() {
  const { data: blogsData } = useGetAllBlogs();
  const { data: techStackData } = useGetAllTechStacks();

  const firstTwoBlogsData = blogsData ? blogsData.slice(0, 2) : [];

  // Filter tech stack data to include only items with 'favourite' tag
  const favouriteTechStacks =
    techStackData?.filter((ts) => ts.techStackTags.includes("favourite")) || [];

  return (
    <div className="w-full h-full flex flex-col mx-auto">
      <div className="border-b pb-4">
        <h3 className="text-sm">Hi, welcome to my digital space</h3>
        <p className="text-lg">
          I am Rahul, I believe in delivering digital experiences with next
          level user experience and ease.
        </p>
      </div>

      <div className="flex flex-col my-8">
        <div className="grid grid-cols-2 gap-4 mt-4">
          <CurrentProjectsGrid currentProjectsData={currentProjectsData} />
        </div>
      </div>

      <div className="flex flex-col mb-8">
        <div className="grid grid-cols-2 gap-4 mt-4">
          <CompletedProjectsGrid
            completedProjectsData={completedProjectsData}
          />
        </div>
      </div>
      <div className="flex flex-col items-center text-center">
        {!blogsData?.length ? (
          <>
            <h3 className="text-2xl font-bold tracking-tight">
              You have no documents
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              Documents will show here once you&apos;ve created documents
            </p>
          </>
        ) : (
          <BlogsGrid blogsData={firstTwoBlogsData} />
        )}
      </div>
      <div className="p-6 bg-gray-100 rounded-lg shadow-md">
        <header className="mb-6">
          <h2 className="text-2xl font-bold">Favourite Stack</h2>
          <h5 className="text-gray-600">
            Programming tech stack for building web apps that I use
          </h5>
        </header>
        <div className="flex flex-col">
          {favouriteTechStacks.length ? (
            <div className="grid sm:grid-cols-3 gap-4">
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
