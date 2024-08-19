"use server";

import { db } from "@/lib/db";
import { z } from "zod";
import { recommendationSchema } from "../../_validations/validations";
import { getRecommendationById } from "@/utils/queries/protected/get-recom-by-id";

export async function updateRecommendationAction(
  recommendationId: string,
  input: z.infer<typeof recommendationSchema>
) {
  try {
    // Update the Recommendation record with new data
    const updatedRecommendation = await db.recommendation.update({
      where: { id: recommendationId },
      data: {
        recommendersName: input.recommendersName,
        recommendersPosition: input.recommendersPosition,
        recommendersSocialLink: input.recommendersSocialLink,
        recommendersReview: input.recommendersReview,
        recommendersImg: input.recommendersImg,
      },
    });

    return updatedRecommendation;
  } catch (error) {
    console.error("Error updating recommendation:", error);
    return null;
  }
}

export const recommendationByIdAction = async (recomId: string) => {
  const recommendationData = await getRecommendationById(recomId);
  return recommendationData;
};
