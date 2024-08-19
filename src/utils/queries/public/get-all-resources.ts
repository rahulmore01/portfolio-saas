"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function allResources() {
  try {
    const resourcesData = await db.resource.findMany();
    if (!resourcesData) {
      throw new Error("resource data not found");
    }
    revalidatePath("/cms/resources");

    return resourcesData;
  } catch (error) {
    console.error("Error fetching resource by ID:", error);
    return null;
  }
}
