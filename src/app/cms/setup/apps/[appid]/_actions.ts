"use server";

import { appSchema } from "@/app/cms/_validations/validations";
import { db } from "@/lib/db"; // Make sure this path is correct according to your project structure
import { getAppById } from "@/utils/queries/protected/get-app-by-id";
import { z } from "zod";

// Define the action for updating an app
export async function updateAppAction(
  appId: string,
  input: z.infer<typeof appSchema>
) {
  try {
    const updatedApp = await db.app.update({
      where: { id: appId },
      data: {
        appName: input.appName,
        appDesc: input.appDesc,
        appImg: input.appImg,
        isPublished: input.isPublished,
      },
    });

    return updatedApp;
  } catch (error) {
    console.error("Error updating app:", error);
    return null;
  }
}

// Define the action for fetching an app by ID
export async function appByIdAction(appId: string) {
  const appData = await getAppById(appId);
  return appData;
}
