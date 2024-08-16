"use server";
import { revalidatePath } from "next/cache";
import { checkRole } from "@/utils/auth/roles";
import { db } from "@/lib/db";

export const createTechStackAction = async (
  techStackName: string,
  techStackImg: string,
  techStackTags: string[],
  isPublished: boolean
) => {
  if (!checkRole("admin")) {
    return null;
  }

  try {
    const techstack = await db.techStack.create({
      data: {
        techStackName,
        techStackImg,
        techStackTags,
        isPublished,
      },
    });

    revalidatePath("/cms/teck-stack");
    return { techstack };
  } catch (error: any) {
    revalidatePath("/cms/teck-stack/create");

    throw new Error("Failed to create tech stack: " + error.message);
  }
};
