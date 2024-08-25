import React from "react";
import { SectionHeading } from "@/components/common/section-head";
import DashedSaperator from "../_components/ui/dashed-saperator";
import { QualitiesSection } from "./_components/qualities-section";
import { EducationSection } from "./_components/edu-section";
import { ProfessionalCareerSection } from "./_components/carrier-section";
import { ProfileSection } from "./_components/profile-section";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { adminProfile } from "@/utils/queries/public/admin-profile";
import { allCarriers } from "@/utils/queries/public/get-all-carriers";
import { allEducation } from "@/utils/queries/public/get-all-educations";
import { allQualities } from "@/utils/queries/public/get-all-qualities";

export default async function AboutPage() {
  const queryClient = new QueryClient();
  // fetch data = queries, mutate data = aciton
  await queryClient.prefetchQuery({
    queryKey: ["get-admin-profile"],
    queryFn: () => adminProfile(),
  });
  await queryClient.prefetchQuery({
    queryKey: ["get-all-carriers"],
    queryFn: () => allCarriers(),
  });
  await queryClient.prefetchQuery({
    queryKey: ["get-all-education"],
    queryFn: () => allEducation(),
  });
  await queryClient.prefetchQuery({
    queryKey: ["get-all-qualities"],
    queryFn: () => allQualities(),
  });
  return (
    <div className="flex h-full w-full flex-col space-y-10">
      <SectionHeading
        title="Here is my journey"
        description="This is the story of my journey, focusing on the qualities and skills I developed in college and through my professional experiences. It reflects the dedication and talent that have shaped my career."
        className="mt-8 w-full"
      />
      <HydrationBoundary state={dehydrate(queryClient)}>
        <ProfileSection />
        <DashedSaperator />
        <ProfessionalCareerSection />
        <DashedSaperator />
        <EducationSection />
        <DashedSaperator />
        <QualitiesSection />
      </HydrationBoundary>
    </div>
  );
}
