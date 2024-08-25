"use client";

import React, { useState } from "react";
import { useGetAllCarriers } from "@/hooks/useGetAllCarriers";
import { useGetAllEducation } from "@/hooks/useGetAllEducation";
import { useGetAllQulities } from "@/hooks/useGetAllQualities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/common/section-head";
import DashedSaperator from "../_components/ui/dashed-saperator";
import ButtonWithLink from "@/components/common/btn-with-link";
import { useGetAdminProfile } from "@/hooks/useGetAdminProfile";
import Image from "next/image";
import { truncateStringAfterWords } from "@/utils/functions/common/truncate-string-after-words";
import { MdOutlineLocationOn, MdOutlineWorkHistory } from "react-icons/md";
import { adminProfile } from "@/utils/queries/public/admin-profile";
import { PiDownloadDuotone } from "react-icons/pi";
import { AiTwotoneMail } from "react-icons/ai";
import CustomCursor from "../_components/ui/custom-cursor";
import Link from "next/link";

export default function AboutPage() {
  const { data: careersData } = useGetAllCarriers();
  const { data: educationsData } = useGetAllEducation();
  const { data: qualitiesData } = useGetAllQulities();
  const { data: adminData } = useGetAdminProfile();
  const [isCursorVisible, setCursorVisible] = useState(false);

  const truncatedBio = adminData?.adminBio
    ? truncateStringAfterWords(adminData.adminBio, 55)
    : "";

  const expInYears: number = 1;
  return (
    <div className="flex h-full w-full flex-col space-y-10">
      <SectionHeading
        title="Here is my journey"
        description="This is the story of my journey, focusing on the qualities and skills I developed in college and through my professional experiences. It reflects the dedication and talent that have shaped my career."
        className="mt-8 w-full"
      />
      <div className="mx-auto flex w-full flex-col justify-items-center gap-4 overflow-hidden rounded-xl border border-border p-4 sm:flex-row md:gap-8 md:p-6">
        <Link
          href={adminData?.adminSocials[1]?.socialHandleLink || ""}
          className="h-full w-full max-w-[210]"
          onMouseEnter={() => setCursorVisible(true)}
          onMouseLeave={() => setCursorVisible(false)}
          target="_blank"
        >
          <Image
            height={300}
            width={320}
            alt="admin_img.png"
            src={adminData?.adminImg || ""}
            className="my-auto h-auto w-full rounded-2xl object-contain"
          />
          <CustomCursor isVisible={isCursorVisible} projectName={"Rahul"} />
        </Link>
        <div className="flex w-full flex-col items-start justify-center space-y-3 rounded-md text-start sm:max-w-[400px] md:max-w-full">
          <div className="flex w-full flex-col items-start justify-center md:flex-row md:items-center md:justify-between">
            <h2 className="text-md mb-2 font-semibold capitalize text-primary sm:text-lg md:mb-0">
              Hey! I am Rahul
            </h2>
            <div className="text-vsm flex gap-2 font-thin text-primary-foreground">
              <div className="flex h-full w-full gap-1">
                <MdOutlineWorkHistory className="h-4 w-4" />
                {expInYears}+ Yr
              </div>
              <div className="flex h-full w-full gap-1">
                <MdOutlineLocationOn className="h-4 w-4" />
                {adminData?.adminLocation}
              </div>
            </div>
          </div>

          <p className="font-base text-sm text-primary-foreground opacity-80 sm:text-base">
            {truncatedBio.length > 35 && (
              <span className="md:hidden">
                {truncateStringAfterWords(truncatedBio, 35)}
              </span>
            )}
            <span className="hidden md:block">{truncatedBio}</span>
          </p>
          <div className="flex justify-items-center gap-4 pt-2">
            <ButtonWithLink
              btnText="Connect"
              href="/contact"
              className="rounded-md border border-border bg-muted px-3 py-1 sm:px-4 sm:py-2 sm:text-base"
              icon={<AiTwotoneMail className="mr-1 h-4 w-4" />}
            />
            <ButtonWithLink
              btnText="Resume"
              href=""
              className="rounded-md border border-border px-3 py-1 sm:px-4 sm:py-2 sm:text-base"
              icon={<PiDownloadDuotone className="mr-1 h-4 w-4" />}
            />
          </div>
        </div>
      </div>

      <DashedSaperator />
      {/* Professional Career Section */}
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

      {/* Education Section */}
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

      {/* Qualities Section */}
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
    </div>
  );
}
