import UpdateQualityForm from "./update-quality-form";

export default function UpdateQuality({
  params,
}: {
  params: { qualityid: string };
}) {
  return (
    <div>
      <UpdateQualityForm qualityId={params.qualityid} />
    </div>
  );
}
