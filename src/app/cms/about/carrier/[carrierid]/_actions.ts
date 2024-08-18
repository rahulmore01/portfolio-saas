"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";
import { getCareerById } from "@/utils/queries/protected/get-carrier-by-id";

export async function updateCareerAction(
  id: string,
  data: {
    orgName?: string;
    positionInOrg?: string;
    duration?: string;
    workLocation?: string;
    isPublished?: boolean;
  }
) {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }
  try {
    const updatedCareer = await db.professionalCareer.update({
      where: { id },
      data: {
        orgName: data.orgName,
        positionInOrg: data.positionInOrg,
        duration: data.duration,
        workLocation: data.workLocation,
        isPublished: data.isPublished,
      },
    });
    return updatedCareer;
  } catch (error) {
    console.error("Error updating professional career:", error);
    return null;
  }
}

export const careerByIdAction = async (carrierId: string) => {
  const blogData = await getCareerById(carrierId);
  return blogData;
};
