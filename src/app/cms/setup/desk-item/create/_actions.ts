"use server";

import { db } from "@/lib/db";

export async function createDeskItemAction(
  accessoryName: string,
  accessoryImg: string,
  isPublished: boolean
) {
  try {
    const newDeskItem = await db.deskSetup.create({
      data: {
        accessoryName,
        accessoryImg,
        isPublished,
      },
    });
    return newDeskItem;
  } catch (error) {
    console.error("Error creating desk item:", error);
    return null;
  }
}
