"use client";
import React from "react";
import TechStackCard from "../_components/tech-stack-card";
import { useGetAllTechStacks } from "@/hooks/useGetAllTechStacks";
import { Tag, TechStackItem } from "@/utils/types/globals";
import { SectionHeading } from "@/components/common/section-head";

// Import the icons
import { MdOutlineFavoriteBorder } from "react-icons/md";
import { BsUiRadios } from "react-icons/bs";
import { CiServer } from "react-icons/ci";
import { RiSettings3Line } from "react-icons/ri";
import { MdOutlineSecurity } from "react-icons/md";
import { BiServer } from "react-icons/bi";
import { SpacedSaperator } from "../_components/ui/saperator";

export default function TechStackPage() {
  const { data: techStackData } = useGetAllTechStacks();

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

  return (
    <section className="flex w-full flex-col">
      <SectionHeading
        title="My Preferred Tech Stack"
        description="These are the programming technologies I trust and frequently use to build robust and scalable web applications. Each tool in my tech stack is chosen for its reliability and effectiveness, allowing me to create user-focused solutions that perform seamlessly across various platforms."
      />

      <div className="flex flex-col">
        {Object.entries(tags).map(([tag, tss]) => (
          <div key={tag}>
            <h3 className="text-md mb-4 flex justify-items-center font-semibold capitalize leading-5">
              {categoryIcons[tag as Tag]}
              {/* Render the icon */}
              {tag === "other" ? "Other Tech & Tools" : tag}
            </h3>
            {tss.length ? (
              <>
                <div className="vs:grid-cols-2 my-8 grid w-full grid-cols-4 gap-4 gap-x-4 sm:gap-x-12 md:grid-cols-3 lg:grid-cols-4">
                  {tss.map((ts) => (
                    <TechStackCard key={ts.id} {...ts} />
                  ))}
                </div>
                <SpacedSaperator />
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                No items found in this tag
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
