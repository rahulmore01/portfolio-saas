import React from "react";
import BlogCard from "../_components/blog-card";
import Link from "next/link";

interface Blog {
  id: number;
  name: string;
  date: string;
  isPublished: boolean;
}

const blogs: Blog[] = [
  {
    id: 1,
    name: "Blog Post 1",
    date: "Aug 02, 2024",
    isPublished: true,
  },
  {
    id: 2,
    name: "Blog Post 2",
    date: "Jul 15, 2024",
    isPublished: false,
  },
  {
    id: 3,
    name: "Blog Post 3",
    date: "Jun 20, 2024",
    isPublished: true,
  },
];

export default function BlogsPage() {
  return (
    <div className="w-full">
      <div className="w-full flex justify-end mt-20">
        <Link href="/cms/blogs/create">Create</Link>
      </div>
      <div className="grid sm:grid-cols-3 gap-4 mx-auto">
        {blogs.map((blog) => (
          <BlogCard
            key={blog.id}
            id={blog.id}
            name={blog.name}
            date={blog.date}
            isPublished={blog.isPublished}
          />
        ))}
      </div>
    </div>
  );
}
