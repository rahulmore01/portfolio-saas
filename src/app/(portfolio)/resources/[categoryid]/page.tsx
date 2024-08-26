"use client";

import { useGetResourceById } from "@/hooks/useGetResourceById";
import React from "react";
import { SectionHeading } from "@/components/common/section-head";
import Link from "next/link";
import {
  Bookmark,
  BookmarkCheck,
  BookMarked,
  BookmarkIcon,
  BookmarkX,
} from "lucide-react";
import { BiBookmark } from "react-icons/bi";
import { PiBookmarkDuotone } from "react-icons/pi";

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
    <div className="mx-auto mb-14 mt-8 flex w-full flex-col space-y-14">
      <SectionHeading
        title={resourceData?.tagName || "Resources"}
        description={`Explore the links related to ${resourceData?.tagName || "this category"}.`}
      />
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {resourceData?.resources.map((resourceLink) => (
          <Link
            target="_blank"
            href={resourceLink.resourceLink}
            key={resourceLink.id}
            rel="noopener noreferrer"
            className="group flex items-center space-x-4 rounded-md border border-border bg-background px-4 py-2 transition-colors duration-200 ease-in-out hover:bg-muted"
          >
            <h3 className="flex w-full max-w-28 justify-items-center gap-2 capitalize leading-4 text-primary-foreground group-hover:text-primary-foreground md:max-w-40">
              <PiBookmarkDuotone className="h-4 w-4" />

              {resourceLink.resourceName}
            </h3>
            <p className="text-vsm w-full truncate text-start font-thin text-secondary">
              {resourceLink.resourceLink}
            </p>
          </Link>
        ))}
      </ul>
    </div>
  );
}
