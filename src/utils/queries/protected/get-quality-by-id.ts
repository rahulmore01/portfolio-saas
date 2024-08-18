"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";

export async function getQualityById(qualityId: string) {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }
  try {
    const qualityData = await db.quality.findUnique({
      where: { id: qualityId },
    });
    if (!qualityData) {
      throw new Error("quality data not found");
    }
    return qualityData;
  } catch (error) {
    console.error("Error fetching quality by ID:", error);
    return null;
  }
}
