import React from "react";
import { Badge } from "@/components/ui/badge"; // ShadCN badge component
import BlogsGrid from "../_components/blogs-grid";
import TechStack from "../_components/tech-stach";

import { Recommendations } from "../_components/recomendations";
import { CTA } from "../_components/cta";
import {
  CompletedProjectsGrid,
  CurrentProjectsGrid,
} from "../_components/projects-grid";
import TechStackPage from "../tech-stack/page";
import TechStackCard from "../_components/tech-stack-card";

const blogsData = [
  {
    title: "Understanding React Hooks",
    description:
      "An in-depth guide to understanding and using React hooks effectively in your applications.",
    tags: ["React", "JavaScript", "Web Development"],
    views: 1500,
    publishingDate: "2024-08-01",
  },
  {
    title: "Mastering Next.js",
    description:
      "A comprehensive tutorial on building server-rendered React applications with Next.js.",
    tags: ["Next.js", "React", "SSR", "JavaScript"],
    views: 2000,
    publishingDate: "2024-07-20",
  },
];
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
    thumbnailLink: "https://via.placeholder.com/150", // Thumbnail link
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
  },
];
const techStack = {
  favourite: [
    { techName: "Next.js", techImgLink: "https://path-to-icons/nextjs.svg" },
    { techName: "MongoDB", techImgLink: "https://path-to-icons/mongodb.svg" },
    { techName: "Node.js", techImgLink: "https://path-to-icons/nodejs.svg" },
  ],
};
export default function Profile() {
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
      <div>
        <BlogsGrid blogsData={blogsData} />
      </div>
      <div className="p-6 bg-gray-100 rounded-lg shadow-md">
        <header className="mb-6">
          <h2 className="text-2xl font-bold">Favourite Stack</h2>
          <h5 className="text-gray-600">
            Programming tech stack for building web apps that I use
          </h5>
        </header>
        <div className="flex flex-col">
          <TechStackCard title="Favourite" techArray={techStack.favourite} />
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
