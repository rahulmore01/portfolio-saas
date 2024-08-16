"use server";

import { checkRole } from "@/utils/auth/roles";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const allBlogs = async () => {
  if (!checkRole("admin")) {
    return null;
  }
  try {
    const blogData = await db.blog.findMany();
    if (!blogData) throw new Error("Blogs not found");

    revalidatePath("/cms/blogs");
    return blogData;
  } catch (error: any) {
    throw new Error("Failed to fetch blogs: " + error.message);
  }
};
