"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";
import { updateResourceSchema } from "../../_validations/validations";
import { z } from "zod";
import { getRecommendationById } from "@/utils/queries/protected/get-recom-by-id";

export async function updateResourceAction(
  resourceId: string,
  input: z.infer<typeof updateResourceSchema>,
) {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }

  try {
    // Separate new and existing resource links
    const existingLinks = input.resourceLinks.filter((link) => link.id);
    const newLinks = input.resourceLinks.filter((link) => !link.id);

    // Update the Resource record with new data
    const updatedResource = await db.resource.update({
      where: { id: resourceId },
      data: {
        tagName: input.tagName,
        tagImg: input.tagImg,
        resources: {
          // Update existing links
          update: existingLinks.map((link) => ({
            where: { id: link.id },
            data: {
              resourceName: link.resourceName,
              resourceLink: link.resourceLink,
            },
          })),
          // Create new links
          create: newLinks.map((link) => ({
            resourceName: link.resourceName,
            resourceLink: link.resourceLink,
          })),
        },
      },
      include: {
        resources: true,
      },
    });

    // Remove any resource links that were deleted in the form
    const updatedLinkIds = updatedResource.resources.map((link) => link.id);
    const inputLinkIds = existingLinks.map((link) => link.id);
    const deletedLinkIds = inputLinkIds.filter(
      (id) => !updatedLinkIds.includes(id),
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
