"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";
import { revalidatePath } from "next/cache";

export const createAppAction = async (
  appName: string,
  appDesc: string,
  appImg: string,
  isPublished: boolean
) => {
  if (!checkRole("admin")) {
    return null;
  }
  try {
    const newApp = await db.app.create({
      data: {
        appName,
        appDesc,
        appImg,
        isPublished,
      },
    });

    revalidatePath("/cms/apps"); // Revalidate the apps page to show the new app
    return newApp;
  } catch (error: any) {
    throw new Error("Failed to create app: " + error.message);
  }
};
