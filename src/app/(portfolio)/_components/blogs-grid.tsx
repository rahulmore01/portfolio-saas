import { Button } from "@/components/ui/button";
import BlogCard from "./blog-card";
import Link from "next/link";
import { PiMediumLogoBold } from "react-icons/pi";
import ButtonWithLink from "@/components/common/btn-with-link";
import { Plus } from "lucide-react";
import { TextBlock } from "@/components/common/text-block";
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
      <TextBlock
        title="Viral blogs"
        description="I share my thoughts and experiences on web development, design, and
          more."
        icon={<PiMediumLogoBold strokeWidth={1.5} />}
        href="/blogs"
        btnText="Blogs"
      />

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
