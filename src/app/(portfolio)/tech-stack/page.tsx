"use client";
import React from "react";
import TechStackCard from "../_components/tech-stack-card";
import { useGetAllTechStacks } from "@/hooks/useGetAllTechStacks";

// Define a type for the valid tags including the new 'auth' tag
type Tag = "frontend" | "backend" | "favourite" | "other" | "auth";

// Define the structure of the tech stack item
interface TechStackItem {
  id: string;
  isPublished: boolean;
  techStackImg: string;
  techStackName: string;
  techStackTags: string[];
}

export default function TechStackPage() {
  const { data: techStackData } = useGetAllTechStacks();

  // Initialize the tags object with the new 'auth' tag
  const tags: Record<Tag, TechStackItem[]> = {
    frontend: [],
    backend: [],
    favourite: [],
    other: [], // "other" represents "other tech & tools"
    auth: [], // New category for authentication-related tech stacks
  };

  if (techStackData?.length) {
    techStackData.forEach((ts) => {
      let addedToCategory = false;

      ts.techStackTags.forEach((tag) => {
        if (tags[tag as Tag]) {
          tags[tag as Tag].push(ts);
          addedToCategory = true;
        }
      });

      // Only add to 'other' if it's explicitly tagged as 'other tech & tools'
      if (!addedToCategory && ts.techStackTags.includes("other tech & tools")) {
        tags.other.push(ts);
      }
    });
  }

  return (
    <div className="p-6 bg-gray-100 rounded-lg shadow-md">
      <header className="mb-6">
        <h2 className="text-2xl font-bold">Tech Stack</h2>
        <h5 className="text-gray-600">
          Programming tech stack for building web apps that I use
        </h5>
      </header>
      <div className="flex flex-col space-y-8">
        {Object.entries(tags).map(([tag, tss]) => (
          <div key={tag}>
            <h3 className="text-xl font-semibold capitalize mb-4">
              {tag === "other" ? "Other Tech & Tools" : tag}
            </h3>
            {tss.length ? (
              <div className="grid sm:grid-cols-3 gap-4">
                {tss.map((ts) => (
                  <TechStackCard key={ts.id} {...ts} /> // Spread the ts object to pass as props
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No items found in this tag
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
