import { Button } from "@/components/ui/button";
import BlogCard from "./blog-card";
import Link from "next/link";

interface BlogsData {
  id: string;
  title: string;
  description: string;
  tags: string[];
  views?: string | null; // Allow null or undefined
  articleLink: string;
  publishingDate: Date; // assuming you're formatting this as a string
  isPublished: boolean;
}

export default function BlogsGrid({ blogsData }: { blogsData: BlogsData[] }) {
  return (
    <div className="mt-14 flex w-full flex-col space-y-14">
      <div className="text-start">
        <div className="flex items-center justify-between">
          <h1 className="font-mukta text-xl font-bold capitalize opacity-90 sm:text-xl">
            Viral blogs
          </h1>
          <Link
            href={"/blogs"}
            className="rounded-[6px] border px-3 py-1 text-sm font-normal"
          >
            View All{" "}
          </Link>
        </div>

        <h6 className="font-mukta text-base font-thin text-primary">
          I share my thoughts and experiences on web development, design, and
          more.
        </h6>
      </div>

      <div className="w-full grid-cols-1">
        {blogsData.map((blog) => (
          <BlogCard
            key={blog.id} // Pass the id for unique identification
            id={blog.id} // Ensure all required props are passed
            title={blog.title}
            description={blog.description}
            tags={blog.tags}
            views={blog?.views || "No views available"} // Provide a default value for views
            articleLink={blog.articleLink}
            publishingDate={blog.publishingDate}
            isPublished={blog.isPublished}
          />
        ))}
      </div>
    </div>
  );
}
