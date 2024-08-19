import UpdateResourceForm from "./update-res-form";

export default function UpdateResource({
  params,
}: {
  params: { resid: string };
}) {
  return (
    <div className="p-4">
      <UpdateResourceForm resourceId={params.resid} />
    </div>
  );
}
