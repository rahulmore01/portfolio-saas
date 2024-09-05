"use client";

import React from "react";
import TechStackCard from "../_components/tech-stack-card";
import { useGetAllTechStacks } from "@/hooks/useGetAllTechStacks";
import { Tag, TechStackItem } from "@/utils/types/globals";
import { SectionHeading } from "@/components/common/section-head";
import { SpacedSaperator } from "../_components/ui/saperator";
import { motion } from "framer-motion";
import { MdOutlineFavoriteBorder } from "react-icons/md";
import { BsUiRadios } from "react-icons/bs";
import { BiServer } from "react-icons/bi";
import { RiSettings3Line } from "react-icons/ri";
import { MdOutlineSecurity } from "react-icons/md";
import { TechStackPageSkeleton } from "./_components/loading";

export default function TechStackPage() {
  const { data: techStackData, isLoading } = useGetAllTechStacks();

  const tags: Record<Tag, TechStackItem[]> = {
    favourite: [],
    frontend: [],
    backend: [],
    auth: [],
    other: [],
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

      if (!addedToCategory && ts.techStackTags.includes("other tech & tools")) {
        tags.other.push(ts);
      }
    });
  }

  const categoryIcons = {
    favourite: (
      <MdOutlineFavoriteBorder className="mr-2 inline-block text-primary-foreground" />
    ),
    frontend: (
      <BsUiRadios className="mr-2 inline-block text-primary-foreground" />
    ),
    backend: <BiServer className="mr-2 inline-block text-primary-foreground" />,
    other: (
      <RiSettings3Line className="mr-2 inline-block text-primary-foreground" />
    ),
    auth: (
      <MdOutlineSecurity className="mr-2 inline-block text-primary-foreground" />
    ),
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  if (isLoading) {
    return <TechStackPageSkeleton />;
  }

  return (
    <section className="flex w-full flex-col">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.6 }}
      >
        <SectionHeading
          title="My Preferred Tech Stack"
          description="These are the programming technologies I trust and frequently use to build robust and scalable web applications. Each tool in my tech stack is chosen for its reliability and effectiveness, allowing me to create user-focused solutions that perform seamlessly across various platforms."
        />
      </motion.div>

      <div className="flex flex-col">
        {Object.entries(tags).map(([tag, tss]) => (
          <motion.div
            key={tag}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-4 flex justify-items-center text-md font-semibold capitalize leading-5">
              {categoryIcons[tag as Tag]}
              {tag === "other" ? "Other Tech & Tools" : tag}
            </h3>
            {tss.length ? (
              <>
                <motion.div
                  className="grid w-full grid-cols-4 gap-4 gap-x-4 vs:grid-cols-2 sm:gap-x-12 md:grid-cols-3 lg:grid-cols-4"
                  initial="hidden"
                  animate="visible"
                  variants={fadeIn}
                  transition={{ duration: 0.6, staggerChildren: 0.2 }}
                >
                  {tss.map((ts) => (
                    <motion.div key={ts.id} variants={fadeIn}>
                      <TechStackCard {...ts} />
                    </motion.div>
                  ))}
                </motion.div>
                <SpacedSaperator />
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                No items found in this tag
              </p>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
