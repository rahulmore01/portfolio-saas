"use server";

import { checkRole } from "@/utils/auth/roles";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const allTechStacks = async () => {
  // if (!checkRole("admin")) {
  //   return null;
  // }
  try {
    const techStackData = await db.techStack.findMany();
    if (!techStackData) throw new Error("Tech-stack not found");

    revalidatePath("/cms/tech-stack");
    return techStackData;
  } catch (error: any) {
    throw new Error("Failed to fetch blogs: " + error.message);
  }
};
