"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";

export async function createCareerAction(values: {
  orgName: string;
  positionInOrg: string;
  duration: string;
  workLocation: string;
  isPublished: boolean;
}) {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }
  try {
    const newCareer = await db.professionalCareer.create({
      data: {
        orgName: values.orgName,
        positionInOrg: values.positionInOrg,
        duration: values.duration,
        workLocation: values.workLocation,
        isPublished: values.isPublished,
      },
    });
    return newCareer;
  } catch (error) {
    console.error("Error creating professional career:", error);
    return null;
  }
}
