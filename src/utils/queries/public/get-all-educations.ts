"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const allEducation = async () => {
  try {
    const educationData = await db.education.findMany();
    if (!educationData) throw new Error("education not found");

    revalidatePath("/cms/about");
    return educationData;
  } catch (error: any) {
    throw new Error("Failed to fetch education : " + error.message);
  }
};
