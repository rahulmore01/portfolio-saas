"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";
import { getProjectById } from "@/utils/queries/protected/get-proj-by-id";
// import { getProjectById } from "@/utils/queries/get-project-by-id";
import { ProjectData } from "@/utils/types/globals";
import { revalidatePath } from "next/cache";

export const updateProjectAction = async (
  projectId: string,
  values: ProjectData
) => {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }

  try {
    const updatedProject = await db.project.update({
      where: { id: projectId },
      data: {
        projectName: values.projectName,
        projectDesc: values.projectDesc,
        tags: values.tags,
        githubLink: values.githubLink,
        liveLink: values.liveLink,
        demoVideoLink: values.demoVideoLink,
        likes: values.likes,
        thumbnailLink: values.thumbnailLink,
        isPaid: values.isPaid,
        oldPrice: values.oldPrice,
        newPrice: values.newPrice,
        isCompleted: values.isCompleted,
        isPublished: values.isPublished,
        publishingDate: new Date(values.publishingDate),
      },
    });
    revalidatePath("/cms/projects");

    return updatedProject;
  } catch (error: any) {
    revalidatePath(`/cms/projects/${projectId}`);
    throw new Error("Failed to update project: " + error.message);
  }
};

export const projectByIdAction = async (projectId: string) => {
  const projectData = await getProjectById(projectId);
  return projectData;
};
