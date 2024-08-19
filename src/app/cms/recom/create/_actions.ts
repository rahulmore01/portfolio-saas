"use server";

import { db } from "@/lib/db";
import { z } from "zod";
import { recommendationSchema } from "../../_validations/validations";
import { checkRole } from "@/utils/auth/roles";

export async function createRecommendationAction(
  values: z.infer<typeof recommendationSchema>
) {
  if (!checkRole("admin")) {
    return null;
  }
  try {
    const recommendationData = await db.recommendation.create({
      data: { ...values },
    });

    return recommendationData;
  } catch (error) {
    console.error("Error creating recommendation:", error);
    throw new Error("Failed to create recommendation");
  }
}
