import React from "react";
import BlogsGrid from "../_components/blogs-grid";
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

export default function BlogsPage() {
  return (
    <section>
      <BlogsGrid blogsData={blogsData} />
    </section>
  );
}
