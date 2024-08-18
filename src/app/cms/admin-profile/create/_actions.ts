"use server";
import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";
import { AdminProfile, AdminSocials } from "@/utils/types/globals";

export const createAdminProfileAction = async (values: AdminProfile) => {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }
  try {
    const newAdminProfile = await db.adminProfile.create({
      data: {
        adminName: values.adminName,
        adminBio: values.adminBio,
        adminLocation: values.adminLocation,
        adminImg: values.adminImg || "",
        adminStatus: values.adminStatus,
        adminOccupation: values.adminOccupation,
        adminResume: values.adminResume,
        adminSocials: {
          create:
            values.adminSocials?.map((social) => ({
              socialHandleName: social.socialHandleName,
              socialHandleImg: social.socialHandleImg,
              isPublished: social.isPublished,
              socialHandleLink: social.socialHandleLink,
            })) || [],
        },
      },
    });

    return newAdminProfile;
  } catch (error: any) {
    throw new Error("Failed to create admin profile: " + error.message);
  }
};
