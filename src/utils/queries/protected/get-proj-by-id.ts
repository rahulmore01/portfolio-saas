"use server";
import { checkRole } from "@/utils/auth/roles";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const getProjectById = async (projectId: string) => {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }

  try {
    const projectData = await db.project.findFirst({
      where: { id: projectId },
    });

    if (!projectData) {
      throw new Error("Project not found");
    }

    revalidatePath(`/cms/projects/${projectId}`);
    return projectData;
  } catch (error: any) {
    throw new Error("Failed to fetch project: " + error.message);
  }
};
