"use server";

export const updateBlogAction = async (
  title: string,
  description: string,
  tags: string[],
  views: string,
  articleLink: string,
  publishingDate: string,
  isPublished: boolean
) => {
  // for Egg..
  // await db.order.update({
  //     where: { id },
  //     data: { status: newStatus },
};
