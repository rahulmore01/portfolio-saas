"use client";

import React from "react";
import { useGetAllEducation } from "@/hooks/useGetAllEducation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function EducationSection() {
  const { data: educationsData } = useGetAllEducation();

  return (
    <section className="mb-8">
      <h2 className="mb-4 text-[1rem] font-thin text-primary-foreground opacity-80">
        Education
      </h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {educationsData?.map((education) => (
          <Card
            key={education.id}
            className="rounded-[10px] border border-border bg-white p-4 transition-shadow duration-200 hover:shadow-lg"
          >
            <CardHeader>
              <CardTitle className="text-md overflow-hidden truncate text-ellipsis whitespace-nowrap font-bold leading-6 opacity-90">
                {education.qualification} from {education.collegeName}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-mukta text-sm font-thin text-primary-foreground opacity-80">
                Duration: {education.duration}
              </p>
              <p className="font-mukta text-sm font-thin text-primary-foreground opacity-80">
                GPA: {education.gpa}
              </p>
              {education.achievement && (
                <p className="font-mukta text-sm font-thin text-primary-foreground opacity-80">
                  Achievement: {education.achievement}
                </p>
              )}
              <p
                className={`mt-2 text-sm font-medium ${
                  education.isPublished ? "text-green-600" : "text-red-600"
                }`}
              >
                {education.isPublished ? "Published" : "Unpublished"}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
