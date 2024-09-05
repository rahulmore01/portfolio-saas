"use client";
import BlogsGrid from "../_components/blogs-grid";
import { useGetAllBlogs } from "@/hooks/useGetAllBlogs";
import ButtonWithLink from "@/components/common/btn-with-link";
import { useGetAdminProfile } from "@/hooks/useGetAdminProfile";
import { FaMedium } from "react-icons/fa6";

export default function BlogsPage() {
  const { data: blogsData, isLoading: isLoadingBlogsData } = useGetAllBlogs();
  const { data: AdminData } = useGetAdminProfile();

  return (
    <section className="flex w-full flex-col">
      <div className="flex flex-col items-center">
        <div className="flex w-full flex-col">
          <BlogsGrid blogsData={blogsData} isLoading={isLoadingBlogsData} />
          <ButtonWithLink
            href={`${AdminData?.adminSocials[2].socialHandleLink}`}
            newTab={true}
            icon={<FaMedium className="h-5 w-5" />}
            btnText="More Blogs"
            className="mx-auto my-14 w-full max-w-[400px] gap-2 bg-primary px-10 py-3 text-sm font-normal text-white hover:!bg-primary-foreground dark:text-black"
          />
        </div>
      </div>
    </section>
  );
}
