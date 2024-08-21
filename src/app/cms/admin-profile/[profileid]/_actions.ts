"use server";

import { z } from "zod";
import { adminProfileSchema } from "../../_validations/validations";
import { db } from "@/lib/db"; // Adjust this import path to match your project's structure
import { getAdminProfileById } from "@/utils/queries/protected/get-admin-profile-by-id";

export async function updateAdminProfileAction(
  profileId: string,
  values: z.infer<typeof adminProfileSchema>,
) {
  try {
    // Update the admin profile in the database
    const updatedProfile = await db.adminProfile.update({
      where: { id: profileId },
      data: {
        adminName: values.adminName,
        adminBio: values.adminBio,
        adminLocation: values.adminLocation,
        adminImg: values.adminImg,
        adminStatus: values.adminStatus,
        adminOccupation: values.adminOccupation,
        adminResume: values.adminResume,
        adminSocials: {
          deleteMany: {}, // This clears all existing socials
          create: values.adminSocials.map((social) => ({
            socialHandleName: social.socialHandleName,
            socialHandleImg: social.socialHandleImg,
            socialHandleLink: social.socialHandleLink,
            isPublished: social.isPublished,
          })),
        },
      },
    });
    console.log("🚀 ~ updatedProfile:", updatedProfile);

    return updatedProfile;
  } catch (error) {
    console.error("Error updating admin profile:", error);
    throw error; // Rethrow the error so it can be caught by the form handler
  }
}

export const adminProfileByIdAction = async (profileId: string) => {
  const profileData = await getAdminProfileById(profileId);
  return profileData;
};
