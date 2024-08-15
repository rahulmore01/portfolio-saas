import BlogCard from "./blog-card";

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
    <div className="w-full h-screen flex flex-col mx-auto">
      <div className="border-b pb-4">
        <h3 className="text-sm text-red-400">Welcome to my Blog</h3>
        <p className="text-lg">
          I share my thoughts and experiences on web development, design, and
          more.
        </p>
      </div>

      <div className="w-full grid grid-cols-1 gap-4">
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
