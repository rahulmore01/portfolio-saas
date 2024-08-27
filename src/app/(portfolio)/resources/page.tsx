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
    <div className="flex min-h-[65vh] w-full flex-col">
      <SectionHeading
        title="Important Resources"
        description="Explore a curated collection of resources, including documentation, essential blogs, and useful tools. These are organized into relevant categories, providing easy access to valuable links that support and enhance your development workflow."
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
