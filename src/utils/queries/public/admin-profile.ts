"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const adminProfile = async () => {
  try {
    // Get the first admin profile
    const adminProfileData = await db.adminProfile.findFirst({
      orderBy: {
        id: "asc",
      },
    });

    if (!adminProfileData) throw new Error("Admin Profile not found");

    // Fetch the adminSocials array using the id
    const adminSocialsData = await db.adminSocials.findMany({
      where: {
        adminProfileId: adminProfileData.id,
      },
    });

    // Attach the adminSocials data to the adminProfileData
    const completeProfileData = {
      ...adminProfileData,
      adminSocials: adminSocialsData,
    };

    revalidatePath("/cms/admin-profile");
    return completeProfileData;
  } catch (error: any) {
    throw new Error("Failed to fetch Admin Profile: " + error.message);
  }
};
