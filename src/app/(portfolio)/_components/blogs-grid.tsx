import { Button } from "@/components/ui/button";
import BlogCard from "./blog-card";
import Link from "next/link";
import { PiMediumLogoBold } from "react-icons/pi";
import ButtonWithLink from "@/components/common/btn-with-link";
import { Plus } from "lucide-react";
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
      <div className="flex w-full flex-col items-start justify-center gap-4 text-start">
        <PiMediumLogoBold className="text-primary-foreground" />

        <div className="flex w-full items-center justify-between">
          <h1 className="font-mukta text-xl font-bold capitalize text-primary opacity-90 sm:text-xl">
            Viral blogs
          </h1>
          <ButtonWithLink
            className="text-vsm flex items-center justify-center gap-1 rounded-[8px] border-[0.2px] border-border bg-muted-foreground px-2 py-[6px] font-normal"
            href={"/blogs"}
            btnText=" View All"
            icon={<Plus className="h-3 w-3" strokeWidth={2.5} />}
          />
        </div>
        <h6 className="font-mukta text-base font-thin text-primary-foreground">
          I share my thoughts and experiences on web development, design, and
          more.
        </h6>
      </div>

      <div className="flex w-full flex-col gap-8">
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
