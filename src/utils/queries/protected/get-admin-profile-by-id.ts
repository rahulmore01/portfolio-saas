"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";

export async function getAdminProfileById(profileId: string) {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }
  try {
    const profileData = await db.adminProfile.findUnique({
      where: { id: profileId },
      include: {
        adminSocials: true,
      },
    });
    if (!profileData) {
      throw new Error("profile data not found");
    }
    return profileData;
  } catch (error) {
    console.error("Error fetching professional profile by ID:", error);
    return null;
  }
}
