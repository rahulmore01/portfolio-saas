"use client";

import React from "react";
import { useGetResourceById } from "@/hooks/useGetResourceById";
import { SectionHeading } from "@/components/common/section-head";
import Link from "next/link";
import { PiBookmarkDuotone } from "react-icons/pi";
import { motion } from "framer-motion";

interface ResourceLink {
  id: string;
  resourceName: string;
  resourceLink: string;
}

interface ResourcesByCategoryProps {
  params: { categoryid: string };
}

export default function ResourcesByCategory({
  params,
}: ResourcesByCategoryProps) {
  const { data: resourceData, isLoading } = useGetResourceById(
    params.categoryid,
  );

  return (
    <div className="mx-auto flex min-h-[65vh] w-full flex-col">
      <SectionHeading title={resourceData?.tagName || "Resources"} />
      <motion.ul
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
      >
        {resourceData?.resources.map((resourceLink, index) => (
          <motion.li
            key={resourceLink.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6 }}
          >
            <Link
              target="_blank"
              href={resourceLink.resourceLink}
              rel="noopener noreferrer"
              className="group flex items-center space-x-4 rounded-md border border-border bg-background px-4 py-3 transition-colors duration-200 ease-in-out hover:bg-muted"
            >
              <h3 className="flex w-full max-w-28 justify-items-center gap-2 capitalize leading-4 text-primary-foreground group-hover:text-primary-foreground md:max-w-40">
                <PiBookmarkDuotone className="h-4 w-4" />
                {resourceLink.resourceName}
              </h3>
              <p className="text-vsm w-full truncate text-start font-thin text-secondary">
                {resourceLink.resourceLink}
              </p>
            </Link>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
