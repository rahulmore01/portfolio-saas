import React from "react";
import { Badge } from "@/components/ui/badge"; // ShadCN badge component
import BlogsGrid from "../_components/blogs-grid";
import TechStack from "../_components/tech-stach";
import {
  CompletedProjectsGrid,
  CurrentProjectsGrid,
} from "../_components/projects-grid";
import { Recommendations } from "../_components/recomendations";
import { CTA } from "../_components/cta";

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
        <h2 className="text-xl font-semibold">Currently Building</h2>
        <h6 className="text-sm text-gray-600">
          Subtitle goes here one line, Lorem ipsum dolor sit amet.
        </h6>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <CurrentProjectsGrid />
        </div>
      </div>

      <div className="flex flex-col mb-8">
        <h2 className="text-xl font-semibold">Completed Projects</h2>
        <h6 className="text-sm text-gray-600">
          Subtitle goes here one line, Lorem ipsum dolor sit amet.
        </h6>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <CompletedProjectsGrid />
        </div>
      </div>
      <div>
        <BlogsGrid blogsData={blogsData} />
      </div>
      <div>
        <TechStack />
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
