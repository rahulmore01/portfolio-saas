import { formatDate } from "@/utils/functions/common/format-date";
import { FileText } from "lucide-react";
import Link from "next/link";
import React from "react";

interface BlogCardProps {
  id: string;
  title: string;
  description: string;
  tags: string[];
  views?: string;
  articleLink: string;
  publishingDate: Date;
  isPublished: boolean;
}

export default function BlogCard({
  id,
  title,
  publishingDate,
  isPublished,
}: BlogCardProps) {
  const formattedDate = formatDate(publishingDate);

  return (
    <Link href={`/cms/blogs/${id}`}>
      <article className="flex flex-col w-full max-w-[400px] shadow-md p-4 cursor-pointer hover:shadow-2xl hover:shadow-purple-500/50 transition-shadow duration-300 rounded-md border border-zinc-100 dark:border-zinc-900">
        <div className="flex items-center">
          <FileText className="mr-2 text-white w-7 h-7 bg-blue-600 rounded p-1" />
          <h2 className="font-bold">{title}</h2>
        </div>
        <div className="flex justify-between items-center mt-2">
          <p className="text-xs text-muted-foreground">{formattedDate}</p>
          <button className={isPublished ? "text-green-500" : "text-red-500"}>
            {isPublished ? "Published" : "Unpublished"}
          </button>
        </div>
      </article>
    </Link>
  );
}
