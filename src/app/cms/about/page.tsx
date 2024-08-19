"use client";
import React, { useState } from "react";
import { useGetAllCarriers } from "@/hooks/useGetAllCarriers";
import { useGetAllEducation } from "@/hooks/useGetAllEducation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useGetAllQulities } from "@/hooks/useGetAllQualities";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link"; // Import the Link component

export default function AboutPage() {
  const { data: careersData } = useGetAllCarriers();
  const { data: educationsData } = useGetAllEducation();
  const { data: qualitiesData } = useGetAllQulities();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const handleRedirect = (path: string) => {
    setIsOpen(false);
    router.push(path);
  };

  return (
    <div className=" mx-auto p-6 w-full">
      <h1 className="text-3xl font-bold text-center mb-8">About Me</h1>
      <Tabs defaultValue="career" className="w-full ">
        <div className="w-full flex justify-between">
          <TabsList className="justify-center">
            <TabsTrigger value="career">Professional Career</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="qualities">Qualities</TabsTrigger>
          </TabsList>

          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="mt-4">
                Create
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Select Create Option</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Button
                  variant="outline"
                  onClick={() => handleRedirect("/cms/about/education/create")}
                  className="w-full"
                >
                  Create Education
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleRedirect("/cms/about/carrier/create")}
                  className="w-full"
                >
                  Create Career
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleRedirect("/cms/about/quality/create")}
                  className="w-full"
                >
                  Create Quality
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <TabsContent value="career">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold mb-4">Professional Career</h2>
            <ul className="list-disc list-inside">
              {careersData?.map((career) => (
                <Link href={`/cms/about/carrier/${career.id}`} key={career.id}>
                  <div className="p-4 border rounded-lg shadow-sm cursor-pointer hover:bg-gray-100 transition">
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
                </Link>
              ))}
            </ul>
          </div>
        </TabsContent>

        <TabsContent value="education">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold mb-4">Education</h2>
            <ul className="list-disc list-inside">
              {educationsData?.map((education) => (
                <Link
                  href={`/cms/about/education/${education.id}`}
                  key={education.id}
                >
                  <div className="p-4 border rounded-lg shadow-sm cursor-pointer hover:bg-gray-100 transition">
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
                </Link>
              ))}
            </ul>
          </div>
        </TabsContent>

        <TabsContent value="qualities">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold mb-4">Qualities</h2>
            <ul className="list-disc list-inside">
              {qualitiesData?.map((quality) => (
                <Link
                  href={`/cms/about/quality/${quality.id}`}
                  key={quality.id}
                >
                  <div className="p-4 border rounded-lg shadow-sm cursor-pointer hover:bg-gray-100 transition">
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
                </Link>
              ))}
            </ul>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
