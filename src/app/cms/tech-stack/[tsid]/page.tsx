export default function EditTechStackForm({
  params,
}: {
  params: { tsid: string };
}) {
  return (
    <div className="p-4">
      <h1>{params.tsid}</h1>
      {/* <UpdateBlogForm blogid={params.blogid} /> */}
    </div>
  );
}
