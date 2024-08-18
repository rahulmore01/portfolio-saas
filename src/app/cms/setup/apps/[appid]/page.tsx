import UpdateAppForm from "./update-app-form";

export default function UpdateAppPage({
  params,
}: {
  params: { appid: string };
}) {
  return (
    <div className="p-4">
      <h1>{params.appid}</h1>
      <UpdateAppForm appId={params.appid} />
    </div>
  );
}
