"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";

export async function createEducationAction(values: {
  qualification: string;
  collegeName: string;
  duration: string;
  gpa: string;
  achievement: string;
  isPublished: boolean;
}) {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }

  try {
    const newEducation = await db.education.create({
      data: {
        qualification: values.qualification,
        collegeName: values.collegeName,
        duration: values.duration,
        gpa: values.gpa,
        achievement: values.achievement,
        isPublished: values.isPublished,
      },
    });

    return newEducation;
  } catch (error) {
    console.error("Error creating education:", error);
    throw error; // Re-throw the error to be caught by the client
  }
}
