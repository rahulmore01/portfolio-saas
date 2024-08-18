"use server";
import { db } from "@/lib/db";
import { getQualityById } from "@/utils/queries/protected/get-quality-by-id";

export async function updateQualityAction(
  qualityId: string,
  data: {
    qualityName?: string;
    qualityDesc?: string;
    isPublished?: boolean;
  }
) {
  try {
    const updatedQuality = await db.quality.update({
      where: { id: qualityId },
      data: {
        qualityName: data.qualityName,
        qualityDesc: data.qualityDesc,
        isPublished: data.isPublished,
      },
    });
    return updatedQuality;
  } catch (error) {
    console.error("Error updating quality:", error);
    return null;
  }
}

export async function qualityByIdAction(qualityId: string) {
  const qualityData = await getQualityById(qualityId);
  return qualityData;
}
