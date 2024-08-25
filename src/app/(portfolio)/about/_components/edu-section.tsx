"use client";

import React from "react";
import { useGetAllEducation } from "@/hooks/useGetAllEducation";
import { SectionHeading } from "@/components/common/section-head";

export function EducationSection() {
  const { data: educationsData } = useGetAllEducation();

  return (
    <section className="w-full">
      <SectionHeading title="Education" />
      <div className="my-14 flex flex-col gap-8">
        {educationsData?.map((education, index) => (
          <div
            key={education.id}
            className={`flex flex-col gap-2 rounded-lg border border-border p-4 ${
              educationsData.length === 1
                ? "w-full"
                : `w-full max-w-[800px] ${
                    index % 2 === 0 ? "self-start" : "self-end"
                  }`
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-base font-bold capitalize text-primary">
                {education.qualification}
              </span>
              <p className="text-vsm font-mukta font-thin capitalize tracking-wide text-primary-foreground opacity-80">
                {education.gpa}
              </p>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold capitalize text-primary-foreground">
                {education.collegeName}
              </div>
              <p className="text-vsm font-mukta font-thin text-primary-foreground opacity-80">
                {education.duration}
              </p>
            </div>
            {education.achievement && (
              <div className="mt-2 text-sm font-thin text-primary-foreground opacity-80">
                {education.achievement}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
