"use server";
import { checkRole } from "@/utils/auth/roles";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const getTechStackById = async (tsid: string) => {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }

  try {
    const techStackData = await db.techStack.findFirst({
      where: { id: tsid },
    });

    if (!techStackData) {
      throw new Error("Blog not found");
    }

    revalidatePath(`/cms/blogs/${tsid}`);
    return techStackData;
  } catch (error: any) {
    throw new Error("Failed to fetch blog: " + error.message);
  }
};
