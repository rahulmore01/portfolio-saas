"use server";
import { checkRole } from "@/utils/auth/roles";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const getBlogById = async (blogid: string) => {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }

  try {
    const blogData = await db.blog.findFirst({
      where: { id: blogid },
    });

    if (!blogData) {
      throw new Error("Blog not found");
    }

    revalidatePath(`/cms/blogs/${blogid}`);
    return blogData;
  } catch (error: any) {
    throw new Error("Failed to fetch blog: " + error.message);
  }
};
