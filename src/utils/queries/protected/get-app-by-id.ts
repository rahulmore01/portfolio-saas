"use server";
import { checkRole } from "@/utils/auth/roles";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const getAppById = async (appId: string) => {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }
  try {
    const app = await db.app.findUnique({
      where: { id: appId },
    });

    if (!app) {
      throw new Error("App not found");
    }

    revalidatePath(`/cms/setup/`);
    return app;
  } catch (error: any) {
    throw new Error("Failed to fetch App: " + error.message);
  }
};
