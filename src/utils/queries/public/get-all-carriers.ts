"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const allCarriers = async () => {
  try {
    const carrierData = await db.professionalCareer.findMany();
    if (!carrierData) throw new Error("carrier not found");

    revalidatePath("/cms/about");
    return carrierData;
  } catch (error: any) {
    throw new Error("Failed to fetch carrier : " + error.message);
  }
};
