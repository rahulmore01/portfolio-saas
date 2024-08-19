"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";
import { updateResourceSchema } from "../../_validations/validations";
import { z } from "zod";
import { getResourceById } from "@/utils/queries/protected/get-resource-by-id";
import { getRecommendationById } from "@/utils/queries/protected/get-recom-by-id";

export async function updateResourceAction(
  resourceId: string,
  input: z.infer<typeof updateResourceSchema>
) {
  try {
    // Update the Resource record with new data
    const updatedResource = await db.resource.update({
      where: { id: resourceId },
      data: {
        tagName: input.tagName,
        tagImg: input.tagImg,
        resources: {
          upsert: input.resourceLinks.map((link) => ({
            where: { id: link.id || "new" }, // Upsert based on ID or treat as new
            update: {
              resourceName: link.resourceName,
              resourceLink: link.resourceLink,
            },
            create: {
              resourceName: link.resourceName,
              resourceLink: link.resourceLink,
              id: resourceId, // Set the relationship manually
            },
          })),
        },
      },
      include: {
        resources: true,
      },
    });

    // Remove any resource links that were deleted in the form
    const existingLinkIds = updatedResource.resources.map((link) => link.id);
    const inputLinkIds = input.resourceLinks
      .map((link) => link.id)
      .filter(Boolean);
    const deletedLinkIds = existingLinkIds.filter(
      (id) => !inputLinkIds.includes(id)
    );

    if (deletedLinkIds.length > 0) {
      await db.resourceLink.deleteMany({
        where: {
          id: { in: deletedLinkIds },
        },
      });
    }

    return updatedResource;
  } catch (error) {
    console.error("Error updating resource:", error);
    return null;
  }
}

export const resourceByIdAction = async (resourceId: string) => {
  const resourceData = await getRecommendationById(resourceId);
  return resourceData;
};
