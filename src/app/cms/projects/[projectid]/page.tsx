import React from "react";
import UpdateProjectForm from "./update-proj-form";

export default function CreateProject({
  params,
}: {
  params: { projectid: string };
}) {
  return (
    <div className="p-4">
      <UpdateProjectForm projectId={params.projectid} />
    </div>
  );
}
