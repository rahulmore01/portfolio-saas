"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const allDeskItems = async () => {
  try {
    const deskItemsData = await db.deskSetup.findMany();
    if (!deskItemsData) throw new Error("desk Items not found");

    revalidatePath("/cms/setup");
    return deskItemsData;
  } catch (error: any) {
    throw new Error("Failed to fetch desk Items : " + error.message);
  }
};
