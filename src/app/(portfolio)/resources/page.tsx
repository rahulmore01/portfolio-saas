"use client";

import React from "react";
import ResourceCard from "../_components/resource-card";
import { useGetAllResources } from "@/hooks/useGetAllResources";
import { SectionHeading } from "@/components/common/section-head";

// Adjust the Resource type to match the data returned by useGetAllResources
interface SimpleResource {
  id: string;
  tagName: string;
  tagImg: string;
}

export default function ResourcesPage() {
  const { data: resourcesData } = useGetAllResources();

  return (
    <div className="my-14 flex w-full flex-col space-y-14">
      <SectionHeading
        title="Resources"
        description="Resources like documentations, important blogs tools like excalidraw are included in the related categories in the form of links."
      />
      <div className="grid w-full max-w-4xl grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
        {resourcesData?.map((resource: SimpleResource) => (
          <ResourceCard
            key={resource.id}
            categoryImg={resource.tagImg}
            categoryName={resource.tagName}
            categoryId={resource.id}
          />
        ))}
      </div>
    </div>
  );
}
