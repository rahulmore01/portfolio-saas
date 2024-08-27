import React from "react";
import { SectionHeading } from "@/components/common/section-head";
import { SpacedSaperator } from "../_components/ui/saperator";
import { QualitiesSection } from "./_components/qualities-section";
import { EducationSection } from "./_components/edu-section";
import { ProfessionalCareerSection } from "./_components/carrier-section";
import { ProfileSection } from "./_components/profile-section";

export default function About() {
  return (
    <div className="flex h-full min-h-[65vh] w-full flex-col">
      <SectionHeading
        title="Here is my journey"
        description="This is the story of my journey, focusing on the qualities and skills I developed in college and through my professional experiences. It reflects the dedication and talent that have shaped my career."
      />
      <ProfileSection />
      <SpacedSaperator />
      <ProfessionalCareerSection />
      <SpacedSaperator />
      <EducationSection />
      <SpacedSaperator />
      <QualitiesSection />
    </div>
  );
}
