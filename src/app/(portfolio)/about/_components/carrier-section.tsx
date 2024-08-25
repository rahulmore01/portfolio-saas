"use client";

import React from "react";
import { useGetAllCarriers } from "@/hooks/useGetAllCarriers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/common/section-head";

export function ProfessionalCareerSection() {
  const { data: careersData } = useGetAllCarriers();

  return (
    <section className="w-full bg-red-400">
      <SectionHeading title="Professional Career" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {careersData?.map((career) => (
          <Card
            key={career.id}
            className="rounded-[10px] border border-border bg-white p-4 transition-shadow duration-200 hover:shadow-lg"
          >
            <CardHeader>
              <CardTitle className="text-md overflow-hidden truncate text-ellipsis whitespace-nowrap font-bold leading-6 opacity-90">
                {career.positionInOrg} at {career.orgName}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-mukta text-sm font-thin text-primary-foreground opacity-80">
                Duration: {career.duration}
              </p>
              <p className="font-mukta text-sm font-thin text-primary-foreground opacity-80">
                Location: {career.workLocation}
              </p>
              <p
                className={`mt-2 text-sm font-medium ${
                  career.isPublished ? "text-green-600" : "text-red-600"
                }`}
              >
                {career.isPublished ? "Published" : "Unpublished"}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
