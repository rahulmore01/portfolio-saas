"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function allRecommendation() {
  try {
    const recommendationData = await db.recommendation.findMany();
    if (!recommendationData) {
      throw new Error("recommendation data not found");
    }
    revalidatePath("/cms/recom");
    revalidatePath("/profile");

    return recommendationData;
  } catch (error) {
    console.error("Error fetching recommendation by ID:", error);
    return null;
  }
}
