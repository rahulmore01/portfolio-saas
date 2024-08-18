"use server";
import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";
import { getEducationById } from "@/utils/queries/protected/get-education-by-id";
import { revalidatePath } from "next/cache";

export async function updateEducationAction(
  eduId: string,
  data: {
    qualification: string;
    collegeName: string;
    duration: string;
    gpa: string;
    achievement: string;
    isPublished: boolean;
  }
) {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }

  try {
    const updatedEducation = await db.education.update({
      where: { id: eduId },
      data: {
        qualification: data.qualification,
        collegeName: data.collegeName,
        duration: data.duration,
        gpa: data.gpa,
        achievement: data.achievement,
        isPublished: data.isPublished,
      },
    });
    revalidatePath("/cms/about");
    return updatedEducation;
  } catch (error) {
    console.error("Error updating education:", error);
    return null;
  }
}

export async function educationByIdAction(eduId: string) {
  const educationData = await getEducationById(eduId);
  return educationData;
}
