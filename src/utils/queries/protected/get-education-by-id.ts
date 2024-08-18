"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";

export async function getEducationById(eduId: string) {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }
  try {
    const educationData = await db.education.findUnique({
      where: { id: eduId },
    });
    if (!educationData) {
      throw new Error("education data not found");
    }
    return educationData;
  } catch (error) {
    console.error("Error fetching education by ID:", error);
    return null;
  }
}
