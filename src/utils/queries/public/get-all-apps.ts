"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const allApps = async () => {
  try {
    const appsData = await db.app.findMany();
    if (!appsData) throw new Error("apps not found");

    revalidatePath("/cms/setup");
    return appsData;
  } catch (error: any) {
    throw new Error("Failed to fetch apps: " + error.message);
  }
};
