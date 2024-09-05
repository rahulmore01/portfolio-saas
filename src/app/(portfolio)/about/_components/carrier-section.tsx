"use client";

import React from "react";
import { useGetAllCarriers } from "@/hooks/useGetAllCarriers";
import { SectionHeading } from "@/components/common/section-head";
import { ProfessionalCareerSectionSkeleton } from "./loading";

export function ProfessionalCareerSection() {
  const { data: careersData, isLoading: isLoadingCarriers } =
    useGetAllCarriers();

  if (isLoadingCarriers) {
    return <ProfessionalCareerSectionSkeleton />;
  }

  return (
    <section className="w-full">
      <SectionHeading title="Professional Career" />
      <div className="flex flex-col gap-8">
        {careersData?.map((career, index) => (
          <div
            key={career.id}
            className={`flex w-full max-w-[800px] flex-col gap-2 rounded-lg border border-border p-4 ${
              index % 2 === 0 ? "self-start" : "self-end"
            }`}
          >
            <div className="flex flex-col items-start justify-between vs:flex-row vs:items-center">
              <span className="text-base font-bold capitalize text-primary">
                {career.orgName}
              </span>
              <p className="font-mukta text-vsm font-thin capitalize tracking-wide text-primary-foreground opacity-80">
                {career.workLocation}
              </p>
            </div>
            <div className="flex flex-col items-start justify-between vs:flex-row vs:items-center">
              <div className="text-sm font-bold capitalize text-primary-foreground">
                {career.positionInOrg}
              </div>
              <p className="font-mukta text-vsm font-thin text-primary-foreground opacity-80">
                {career.duration}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
