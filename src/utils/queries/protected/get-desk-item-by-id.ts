"use server";
import { checkRole } from "@/utils/auth/roles";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const getDeskItemById = async (itemId: string) => {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }
  try {
    const deskItem = await db.deskSetup.findUnique({
      where: { id: itemId },
    });

    if (!deskItem) {
      throw new Error("deskItem not found");
    }

    revalidatePath(`/cms/setup/`);
    return deskItem;
  } catch (error: any) {
    throw new Error("Failed to fetch deskItem: " + error.message);
  }
};
