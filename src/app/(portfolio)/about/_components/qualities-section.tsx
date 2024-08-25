"use client";

import React from "react";
import { useGetAllQulities } from "@/hooks/useGetAllQualities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function QualitiesSection() {
  const { data: qualitiesData } = useGetAllQulities();

  return (
    <section>
      <h2 className="mb-4 text-[1rem] font-thin text-primary-foreground opacity-80">
        Qualities
      </h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {qualitiesData?.map((quality) => (
          <Card
            key={quality.id}
            className="rounded-[10px] border border-border bg-white p-4 transition-shadow duration-200 hover:shadow-lg"
          >
            <CardHeader>
              <CardTitle className="text-md overflow-hidden truncate text-ellipsis whitespace-nowrap font-bold leading-6 opacity-90">
                {quality.qualityName}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-mukta text-sm font-thin text-primary-foreground opacity-80">
                {quality.qualityDesc}
              </p>
              <p
                className={`mt-2 text-sm font-medium ${
                  quality.isPublished ? "text-green-600" : "text-red-600"
                }`}
              >
                {quality.isPublished ? "Published" : "Unpublished"}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
