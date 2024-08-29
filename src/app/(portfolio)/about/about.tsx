"use client";
import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/common/section-head";
import { SpacedSaperator } from "../_components/ui/saperator";
import { QualitiesSection } from "./_components/qualities-section";
import { EducationSection } from "./_components/edu-section";
import { ProfessionalCareerSection } from "./_components/carrier-section";
import { ProfileSection } from "./_components/profile-section";

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={sectionVariants}
      transition={{ duration: 0.6 }}
      className="flex h-full min-h-[65vh] w-full flex-col"
    >
      <SectionHeading
        title="Here is my journey"
        description="This is the story of my journey, focusing on the qualities and skills I developed in college and through my professional experiences. It reflects the dedication and talent that have shaped my career."
      />
      <motion.div
        variants={sectionVariants}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <ProfileSection />
      </motion.div>
      <SpacedSaperator />
      <motion.div
        variants={sectionVariants}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <ProfessionalCareerSection />
      </motion.div>
      <SpacedSaperator />
      <motion.div
        variants={sectionVariants}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <EducationSection />
      </motion.div>
      <SpacedSaperator />
      <motion.div
        variants={sectionVariants}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <QualitiesSection />
      </motion.div>
    </motion.div>
  );
}
