"use client";
import React from "react";
import { useGetAllCarriers } from "@/hooks/useGetAllCarriers";
import { useGetAllEducation } from "@/hooks/useGetAllEducation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useGetAllQulities } from "@/hooks/useGetAllQualities";
import { CTA } from "../_components/cta";

export default function AboutPage() {
  const { data: careersData } = useGetAllCarriers();
  const { data: educationsData } = useGetAllEducation();
  const { data: qualitiesData } = useGetAllQulities();

  return (
    <div className="container mx-auto w-full p-6">
      <CTA />
      <h1 className="mb-8 text-center text-3xl font-bold">About Me</h1>
      <Tabs defaultValue="career" className="w-full">
        <TabsList className="justify-center">
          <TabsTrigger value="career">Professional Career</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
          <TabsTrigger value="qualities">Qualities</TabsTrigger>
        </TabsList>

        <TabsContent value="career">
          <div className="space-y-4">
            <h2 className="mb-4 text-2xl font-semibold">Professional Career</h2>
            <ul className="list-inside list-disc">
              {careersData?.map((career) => (
                <li key={career.id}>
                  <div className="rounded-lg border p-4 shadow-sm">
                    <h3 className="text-xl font-semibold">
                      {career.positionInOrg} at {career.orgName}
                    </h3>
                    <p className="text-gray-600">{career.duration}</p>
                    <p className="text-gray-600">
                      Location: {career.workLocation}
                    </p>
                    <p
                      className={`text-sm ${
                        career.isPublished ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {career.isPublished ? "Published" : "Unpublished"}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>

        <TabsContent value="education">
          <div className="space-y-4">
            <h2 className="mb-4 text-2xl font-semibold">Education</h2>
            <ul className="list-inside list-disc">
              {educationsData?.map((education) => (
                <li key={education.id}>
                  <div className="rounded-lg border p-4 shadow-sm">
                    <h3 className="text-xl font-semibold">
                      {education.qualification} from {education.collegeName}
                    </h3>
                    <p className="text-gray-600">{education.duration}</p>
                    <p className="text-gray-600">GPA: {education.gpa}</p>
                    {education.achievement && (
                      <p className="text-gray-600">
                        Achievement: {education.achievement}
                      </p>
                    )}
                    <p
                      className={`text-sm ${
                        education.isPublished
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {education.isPublished ? "Published" : "Unpublished"}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>

        <TabsContent value="qualities">
          <div className="space-y-4">
            <h2 className="mb-4 text-2xl font-semibold">Qualities</h2>
            <ul className="list-inside list-disc">
              {qualitiesData?.map((quality) => (
                <li key={quality.id}>
                  <div className="rounded-lg border p-4 shadow-sm">
                    <h3 className="text-xl font-semibold">
                      {quality.qualityName}
                    </h3>
                    <p className="text-gray-600">{quality.qualityDesc}</p>
                    <p
                      className={`text-sm ${
                        quality.isPublished ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {quality.isPublished ? "Published" : "Unpublished"}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
