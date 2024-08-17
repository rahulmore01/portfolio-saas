import UpdateBlogForm from "./update-blog-form";

export default function UpdateBlogPage({
  params,
}: {
  params: { blogid: string };
}) {
  return (
    <div className="p-4">
      <UpdateBlogForm blogid={params.blogid} />
    </div>
  );
}
