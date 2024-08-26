"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";

export async function createResourceAction(values: {
  tagName: string;
  tagImg: string;
  resourceLinks: Array<{ resourceName: string; resourceLink: string }>;
}) {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }

  try {
    const newResource = await db.resource.create({
      data: {
        tagName: values.tagName,
        tagImg: values.tagImg,
        resources: {
          create: values.resourceLinks.map((link) => ({
            resourceName: link.resourceName,
            resourceLink: link.resourceLink,
          })),
        },
      },
      include: {
        resources: true,
      },
    });

    return newResource;
  } catch (error) {
    console.error("Error creating resource:", error);
    throw error instanceof Error
      ? error
      : new Error("An unknown error occurred");
  }
}
