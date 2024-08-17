import UpdateTechStackForm from "./update-ts-form";

export default function UpdateTechStackPage({
  params,
}: {
  params: { tsid: string };
}) {
  return (
    <div className="p-4">
      <h1>{params.tsid}</h1>
      <UpdateTechStackForm tsid={params.tsid} />
    </div>
  );
}
