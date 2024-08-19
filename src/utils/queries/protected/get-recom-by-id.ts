"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";

export async function getRecommendationById(recomId: string) {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }
  try {
    const recommendationData = await db.recommendation.findUnique({
      where: { id: recomId },
    });
    if (!recommendationData) {
      throw new Error("recommendation data not found");
    }
    return recommendationData;
  } catch (error) {
    console.error("Error fetching recommendation by ID:", error);
    return null;
  }
}
