"use server";
import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";

export async function createQualityAction(data: {
  qualityName: string;
  qualityDesc: string;
  isPublished: boolean;
}) {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }
  try {
    const newQuality = await db.quality.create({
      data: {
        qualityName: data.qualityName,
        qualityDesc: data.qualityDesc,
        isPublished: data.isPublished,
      },
    });
    return newQuality;
  } catch (error) {
    console.error("Error creating quality:", error);
    return null;
  }
}
