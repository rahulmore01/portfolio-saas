"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";

export async function getResourceById(resourceId: string) {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }
  try {
    const resourceData = await db.resource.findUnique({
      where: { id: resourceId },
      include: {
        resources: true,
      },
    });
    if (!resourceData) {
      throw new Error("resource data not found");
    }
    return resourceData;
  } catch (error) {
    console.error("Error fetching professional resource by ID:", error);
    return null;
  }
}
