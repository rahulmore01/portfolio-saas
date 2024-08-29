"use server";

import { db } from "@/lib/db";
import { RateLimitError } from "@/lib/rate-limit/errors";
import { rateLimitByIp } from "@/lib/rate-limit/rate-limiter";
import { revalidatePath } from "next/cache";

type IncreaseLikesResponse = { likes: number } | { error: string }; // Define the union type

export async function increaseLikesAction(
  projectId: string,
): Promise<IncreaseLikesResponse> {
  // Use the new type
  try {
    // Apply rate limiting by IP address- we are not using by key because key needs to be user.id, and we dont have a signed in user so cant track user.
    await rateLimitByIp({ key: "like-project", limit: 5, window: 60 * 1000 }); // limit: 5 likes per minute

    // Find the project and increment its likes
    const updatedProject = await db.project.update({
      where: { id: projectId },
      data: { likes: { increment: 1 } },
    });

    // Revalidate the cache for this project path
    revalidatePath(`/projects/${projectId}`);

    // Return the updated likes count
    return { likes: updatedProject.likes };
  } catch (error: any) {
    if (error instanceof RateLimitError) {
      console.error("Rate limit exceeded:", error.message);
      return { error: "Rate limit exceeded. Please try again later." }; // Return a proper error response
    }

    console.error("Error increasing likes:", error);
    return { error: "Failed to add a Like: " + error.message }; // Return a proper error response
  }
}
