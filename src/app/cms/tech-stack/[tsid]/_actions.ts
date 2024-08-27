"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";
import { getTechStackById } from "@/utils/queries/protected/get-tech-stack-by-id";
import { TeckStack } from "@/utils/types/globals";
import { revalidatePath } from "next/cache";

export const updateTechStackAction = async (
  tsid: string,
  values: TeckStack,
) => {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }

  try {
    const updatedTechStack = await db.techStack.update({
      where: { id: tsid },
      data: {
        techStackName: values.techStackName,
        techStackImg: values.techStackImg,
        techStackTags: values.techStackTags,
        isPublished: values.isPublished,
      },
    });

    revalidatePath("/cms/tech-stack");
    return updatedTechStack;
  } catch (error: any) {
    console.error("Error updating tech stack:", error);
    revalidatePath(`/cms/tech-stack/${tsid}`);
    throw new Error("Failed to update tech stack: " + error.message);
  }
};

export const techStackByIdAction = async (tsid: string) => {
  // we are reusing the action here instead of rewriting
  const techStackData = await getTechStackById(tsid);
  return techStackData;
};
