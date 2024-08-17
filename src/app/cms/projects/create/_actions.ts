"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";
import { ProjectData } from "@/utils/types/globals";

export const createProjectAction = async (values: ProjectData) => {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }

  try {
    const newProject = await db.project.create({
      data: {
        projectName: values.projectName,
        projectDesc: values.projectDesc,
        tags: values.tags,
        githubLink: values.githubLink,
        liveLink: values.liveLink,
        demoVideoLink: values.demoVideoLink,
        likes: values.likes,
        thumbnailLink: values.thumbnailLink,
        isCompleted: values.isCompleted,
        isPublished: values.isPublished,
        publishingDate: new Date(values.publishingDate),
        isPaid: values.isPaid,
        oldPrice: values.oldPrice,
        newPrice: values.newPrice,
      },
    });

    return newProject;
  } catch (error: any) {
    throw new Error("Failed to create project: " + error.message);
  }
};

// export const getProjectByIdAction = async (projectId: string) => {
//   try {
//     const projectData = await db.project.findUnique({
//       where: { id: projectId },
//     });

//     if (!projectData) {
//       throw new Error("Project not found");
//     }

//     return projectData;
//   } catch (error: any) {
//     throw new Error("Failed to fetch project: " + error.message);
//   }
// };
