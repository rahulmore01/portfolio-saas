"use client";

import { useGetResourceById } from "@/hooks/useGetResourceById";
import React from "react";
import { SectionHeading } from "@/components/common/section-head";

// Define the types for the resource and resource link
interface ResourceLink {
  id: string;
  resourceName: string;
  resourceLink: string;
}

interface Resource {
  id: string;
  tagName: string;
  tagImg: string;
  resources: ResourceLink[];
}

interface ResourcesByCategoryProps {
  params: { categoryid: string };
}

export default function ResourcesByCategory({
  params,
}: ResourcesByCategoryProps) {
  // Fetch the resource data from the server
  const { data: resourceData, isLoading } = useGetResourceById(
    params.categoryid,
  );

  return (
    <div className="mx-auto mt-8 flex w-full max-w-2xl flex-col space-y-6">
      <SectionHeading
        title={resourceData?.tagName || "Resources"}
        description={`Explore the links related to ${resourceData?.tagName || "this category"}.`}
      />
      <ul className="space-y-4">
        {resourceData?.resources.map((resourceLink) => (
          <li
            key={resourceLink.id}
            className="group flex items-center space-x-4 rounded-md border border-border bg-background p-4 transition-colors duration-200 ease-in-out hover:bg-muted"
          >
            <a
              href={resourceLink.resourceLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-foreground group-hover:text-primary-foreground"
            >
              {resourceLink.resourceName}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
