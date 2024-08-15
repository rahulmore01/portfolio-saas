// "server-only";

import { checkRole } from "@/utils/auth/roles";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const getAllBlogs = async () => {
  if (!checkRole("admin")) {
    return null;
  }
  try {
    const blogData = await db.blog.findMany();
    if (!blogData) throw new Error("Blogs not found");

    revalidatePath("/blogs");
    return blogData;
  } catch (error: any) {
    throw new Error("Failed to fetch blogs: " + error.message);
  }
};
