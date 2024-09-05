"use client";

import React from "react";
import { motion } from "framer-motion";
import ResourceCard from "../_components/resource-card";
import { useGetAllResources } from "@/hooks/useGetAllResources";
import { SectionHeading } from "@/components/common/section-head";
import { ResourceCardSkeleton } from "./_components/loading";

// Adjust the Resource type to match the data returned by useGetAllResources
interface SimpleResource {
  id: string;
  tagName: string;
  tagImg: string;
}

export default function ResourcesPage() {
  const { data: resourcesData, isLoading } = useGetAllResources(); // Assuming useGetAllResources returns an isLoading state

  return (
    <div className="flex min-h-[65vh] w-full flex-col">
      <SectionHeading
        title="Important Resources"
        description="Explore a curated collection of resources, including documentation, essential blogs, and useful tools. These are organized into relevant categories, providing easy access to valuable links that support and enhance your development workflow."
      />

      <motion.div
        className="grid w-full max-w-4xl grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {isLoading
          ? Array(8)
              .fill(0)
              .map((_, index) => (
                <ResourceCardSkeleton key={index} index={index} />
              ))
          : resourcesData?.map((resource: SimpleResource, index: number) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ResourceCard
                  categoryImg={resource.tagImg}
                  categoryName={resource.tagName}
                  categoryId={resource.id}
                />
              </motion.div>
            ))}
      </motion.div>
    </div>
  );
}
