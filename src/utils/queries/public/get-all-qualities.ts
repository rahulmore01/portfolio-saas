"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const allQualities = async () => {
  try {
    const qualityData = await db.quality.findMany();
    if (!qualityData) throw new Error("quality not found");

    revalidatePath("/cms/about");
    return qualityData;
  } catch (error: any) {
    throw new Error("Failed to fetch quality : " + error.message);
  }
};
