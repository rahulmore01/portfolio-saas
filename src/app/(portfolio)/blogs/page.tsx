import { checkRole } from "@/utils/auth/roles";
import { getAllBlogs } from "@/utils/queries/portfolio/getAllBlogs";
import BlogsGrid from "../_components/blogs-grid";

export default async function BlogsPage() {
  const blogsData = await getAllBlogs();
  console.log("🚀 ~ BlogsPage ~ blogsData:", blogsData);

  return (
    <section>
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed shadow-sm">
        <div>
          {checkRole("admin") && (
            <button className="text-red-500 bg-yellow-500">create blogs</button>
          )}
        </div>
        <div className="flex flex-col items-center text-center">
          {!blogsData?.length ? (
            <>
              <h3 className="text-2xl font-bold tracking-tight">
                You have no documents
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                Documents will show here once you&apos;ve created documents
              </p>
            </>
          ) : (
            <BlogsGrid blogsData={blogsData} />
          )}
        </div>
      </div>
    </section>
  );
}
