import BlogForm from "./edit-blog-form";

export default function EditBlogForm({
  params,
}: {
  params: { blogid: string };
}) {
  return (
    <div className="p-4">
      <h1>Edit Blog Post: {params.blogid}</h1>
      <BlogForm />
    </div>
  );
}
