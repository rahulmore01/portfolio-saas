"use server";

import { db } from "@/lib/db";
import { checkRole } from "@/utils/auth/roles";
import { getBlogById } from "@/utils/queries/protected/get-blog-by-id";
import { BlogData } from "@/utils/types/globals";

export const updateBlogAction = async (blogid: string, values: BlogData) => {
  if (!checkRole("admin")) {
    throw new Error("Unauthorized access");
  }

  try {
    const updatedBlog = await db.blog.update({
      where: { id: blogid },
      data: {
        title: values.title,
        description: values.description,
        tags: values.tags,
        views: values.views,
        articleLink: values.articleLink,
        publishingDate: new Date(values.publishingDate),
        isPublished: values.isPublished,
      },
    });

    return updatedBlog;
  } catch (error: any) {
    throw new Error("Failed to update blog: " + error.message);
  }
};

export const blogByIdAction = async (blogid: string) => {
  // we are reusing the action here instead of rewriting
  const blogData = await getBlogById(blogid);
  return blogData;
};
