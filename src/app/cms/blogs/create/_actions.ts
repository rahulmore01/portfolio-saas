"use server";
import { revalidatePath } from "next/cache";
import { checkRole } from "@/utils/auth/roles";
// import { redirect } from "next/navigation";
import { db } from "@/lib/db";

export const createBlogAction = async (
  title: string,
  description: string,
  tags: string[],
  views: string,
  articleLink: string,
  publishingDate: string,
  isPublished: boolean
) => {
  // Ensure the user has the correct role to perform this action
  if (!checkRole("admin")) {
    return null;
  }

  try {
    // Create a new blog entry in the database
    const blog = await db.blog.create({
      data: {
        title,
        description,
        tags,
        views,
        articleLink,
        publishingDate, // Ensure the date is properly formatted
        isPublished,
      },
    });
    // we are updating cached ("/cms/blogs") path to see created blog

    revalidatePath("/cms/blogs");

    // redirect("/cms/blogs"); // Navigate to the new post page

    return { blog };
  } catch (error: any) {
    // Handle any errors that occur during the creation process
    throw new Error("Failed to create blog: " + error.message);
  }
};
