import { SectionHeadWithBtn } from "@/components/common/section-head";
import BlogCard from "./blog-card";
import { MdOutlineSubject } from "react-icons/md";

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
        title="Viral Blogs"
        description="I share my thoughts and experiences on web development, design, and more."
        icon={<MdOutlineSubject strokeWidth={1} />}
        href="/blogs"
        btnText="Blogs"
      />

      <div className="flex w-full flex-col gap-8">
        {blogsData.map((blog) => (
          <BlogCard
            key={blog.id}
            id={blog.id} // Ensure all required props are passed
            title={blog.title}
            description={blog.description}
            tags={blog.tags}
            views={blog?.views || "No views available"} // Provide a default value for views
            articleLink={blog.articleLink}
            publishingDate={blog.publishingDate} // Format the date if needed
            isPublished={blog.isPublished}
          />
        ))}
      </div>
    </div>
  );
}
