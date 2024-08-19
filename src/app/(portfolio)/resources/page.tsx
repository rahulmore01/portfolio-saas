"use client";

import React from "react";
import ResourceCard from "../_components/resource-card";
import { useGetAllResources } from "@/hooks/useGetAllResources";

// Adjust the Resource type to match the data returned by useGetAllResources
interface SimpleResource {
  id: string;
  tagName: string;
  tagImg: string;
}

export default function ResourcesPage() {
  const { data: resourcesData } = useGetAllResources();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
      {resourcesData?.map((resource: SimpleResource) => (
        <ResourceCard
          key={resource.id}
          categoryImg={resource.tagImg}
          categoryName={resource.tagName}
          categoryId={resource.id}
        />
      ))}
    </div>
  );
}
