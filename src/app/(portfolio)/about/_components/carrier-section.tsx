"use client";

import React from "react";
import { useGetAllCarriers } from "@/hooks/useGetAllCarriers";
import { SectionHeading } from "@/components/common/section-head";

export function ProfessionalCareerSection() {
  const { data: careersData } = useGetAllCarriers();

  return (
    <section className="w-full">
      <SectionHeading title="Professional Career" />
      <div className="my-14 flex flex-col gap-8">
        {careersData?.map((career, index) => (
          <div
            key={career.id}
            className={`flex w-full max-w-[800px] flex-col gap-2 rounded-lg border border-border p-4 ${
              index % 2 === 0 ? "self-start" : "self-end"
            }`}
          >
            <div className="vs:flex-row vs:items-center flex flex-col items-start justify-between">
              <span className="text-base font-bold capitalize text-primary">
                {career.orgName}
              </span>
              <p className="text-vsm font-mukta font-thin capitalize tracking-wide text-primary-foreground opacity-80">
                {career.workLocation}
              </p>
            </div>
            <div className="vs:flex-row vs:items-center flex flex-col items-start justify-between">
              <div className="text-sm font-bold capitalize text-primary-foreground">
                {career.positionInOrg}
              </div>
              <p className="text-vsm font-mukta font-thin text-primary-foreground opacity-80">
                {career.duration}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
