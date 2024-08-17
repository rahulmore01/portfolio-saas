"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const allProjects = async () => {
  try {
    const projectsData = await db.project.findMany();
    if (!projectsData) throw new Error("Projects not found");

    revalidatePath("/cms/projects");
    return projectsData;
  } catch (error: any) {
    throw new Error("Failed to fetch projects: " + error.message);
  }
};
