"use client";

import React from "react";
import ProjectById from "./project-by-id";

export default function ProjectByIdPage({
  params,
}: {
  params: { projectid: string };
}) {
  return (
    <div>
      <ProjectById projectId={params.projectid} />
    </div>
  );
}
