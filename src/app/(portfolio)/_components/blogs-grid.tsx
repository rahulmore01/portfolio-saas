import { SectionHeadWithBtn } from "@/components/common/section-head";
import BlogCard from "./blog-card";
import { PiArticleDuotone } from "react-icons/pi";
import { motion } from "framer-motion";
import BlogCardSkeleton from "../blogs/_components/loading";

interface BlogsData {
  id: string;
  title: string;
  description: string;
  tags: string[];
  views?: string | null;
  articleLink: string;
  publishingDate: Date;
  isPublished: boolean;
}

export default function BlogsGrid({
  blogsData,
  isLoading,
}: {
  blogsData?: BlogsData[];
  isLoading: boolean;
}) {
  return (
    <div className="flex w-full flex-col">
      <SectionHeadWithBtn
        title="Top Blog Posts"
        description="Dive into my collection of blog posts where I share insights, experiences, and tips on web development, design, and beyond. Explore my journey and gain valuable knowledge along the way."
        icon={
          <PiArticleDuotone
            strokeWidth={1.5}
            className="h-4 w-4 sm:h-5 sm:w-5"
          />
        }
        href="/blogs"
        btnText="Blogs"
      />

      <div className="flex w-full flex-col gap-8">
        {isLoading
          ? Array.from({ length: 6 }).map((_, index) => (
              <BlogCardSkeleton key={index} />
            ))
          : blogsData?.map((blog, index) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <BlogCard
                  id={blog.id}
                  title={blog.title}
                  description={blog.description}
                  tags={blog.tags}
                  views={blog?.views || "No views available"}
                  articleLink={blog.articleLink}
                  publishingDate={blog.publishingDate}
                  isPublished={blog.isPublished}
                />
              </motion.div>
            ))}
      </div>
    </div>
  );
}
