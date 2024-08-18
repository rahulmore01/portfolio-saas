"use server";

import { deskItemSchema } from "@/app/cms/_validations/validations";
import { db } from "@/lib/db";
import { getDeskItemById } from "@/utils/queries/protected/get-desk-item-by-id";
import { z } from "zod";

export async function updateDeskItemAction(
  deskItemId: string,
  values: z.infer<typeof deskItemSchema>
) {
  try {
    const updatedDeskItem = await db.deskSetup.update({
      where: { id: deskItemId },
      data: {
        accessoryName: values.accessoryName,
        accessoryImg: values.accessoryImg,
        isPublished: values.isPublished,
      },
    });

    return updatedDeskItem;
  } catch (error) {
    console.error("Error updating desk item:", error);
    return null;
  }
}

// Define the action for fetching a desk item by ID
export async function deskItemByIdAction(deskItemId: string) {
  const deskItemData = await getDeskItemById(deskItemId);
  return deskItemData;
}
