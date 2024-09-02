"use server";
import { revalidatePath } from "next/cache";
import { checkRole } from "@/utils/auth/roles";
import { db } from "@/lib/db";

export const createBlogAction = async (
  title: string,
  description: string,
  tags: string[],
  views: string,
  articleLink: string,
  publishingDate: string,
  isPublished: boolean,
) => {
  if (!checkRole("admin")) {
    return null;
  }

  try {
    const blog = await db.blog.create({
      data: {
        title,
        description,
        tags,
        views,
        articleLink,
        publishingDate,
        isPublished,
      },
    });

    revalidatePath("/cms/blogs");

    return { blog };
  } catch (error: any) {
    throw new Error("Failed to create blog: " + error.message);
  }
};
