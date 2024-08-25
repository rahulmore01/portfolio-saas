"use client";

import React from "react";
import { useGetAllQulities } from "@/hooks/useGetAllQualities";
import { SectionHeading } from "@/components/common/section-head";

export function QualitiesSection() {
  const { data: qualitiesData } = useGetAllQulities();

  return (
    <section className="mx-auto w-full">
      <SectionHeading title="Qualities" />

      <div className="my-14 flex flex-col gap-8">
        {qualitiesData?.map((quality, index) => (
          <div
            key={quality.id}
            className={`flex w-full max-w-[800px] flex-col gap-2 rounded-lg border border-border p-4 ${
              index % 2 === 0 ? "self-start" : "self-end"
            }`}
          >
            <h3 className="text-base font-bold text-primary">
              {quality.qualityName}
            </h3>
            <p className="text-sm font-thin text-primary-foreground">
              {quality.qualityDesc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
