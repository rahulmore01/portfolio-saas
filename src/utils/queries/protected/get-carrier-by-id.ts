"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";

export async function getCareerById(carrierId: string) {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }
  try {
    const careerData = await db.professionalCareer.findUnique({
      where: { id: carrierId },
    });
    if (!careerData) {
      throw new Error("career data not found");
    }
    return careerData;
  } catch (error) {
    console.error("Error fetching professional career by ID:", error);
    return null;
  }
}
