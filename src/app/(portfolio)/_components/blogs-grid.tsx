import { SectionHeadWithBtn } from "@/components/common/section-head";
import BlogCard from "./blog-card";
import { MdOutlineSubject } from "react-icons/md";
import { motion } from "framer-motion";
import { ContainerAnimation, bounceEffect } from "@/utils/motion"; // Import the bounceEffect animation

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

export default function BlogsGrid({ blogsData }: { blogsData: BlogsData[] }) {
  return (
    <div className="mt-14 flex w-full flex-col space-y-14">
      <SectionHeadWithBtn
        title="My Best Blogs"
        description="I share my thoughts and experiences on web development, design, and more."
        icon={<MdOutlineSubject strokeWidth={1} />}
        href="/blogs"
        btnText="Blogs"
      />

      <motion.div
        className="flex w-full flex-col gap-8"
        variants={ContainerAnimation()}
        initial="hidden"
        animate="visible"
      >
        {blogsData.map((blog, index) => (
          <motion.div key={blog.id} variants={bounceEffect(index * 0.1)}>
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
      </motion.div>
    </div>
  );
}
