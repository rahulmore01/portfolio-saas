import { FileText } from "lucide-react";
import Link from "next/link";
import React from "react";

interface BlogCardProps {
  id: string;
  techStackName: string;
  techStackImg: string;
  techStackTags: string[];
}

export default function TechStackCard({
  id,
  techStackName,
  techStackImg,
  techStackTags,
}: BlogCardProps) {
  return (
    <Link href={`/cms/tech-stack/${id}`}>
      <article className="flex flex-col w-full max-w-[400px] shadow-md p-4 cursor-pointer hover:shadow-2xl hover:shadow-purple-500/50 transition-shadow duration-300 rounded-md border border-zinc-100 dark:border-zinc-900">
        <div className="flex items-center">
          <FileText className="mr-2 text-white w-7 h-7 bg-blue-600 rounded p-1" />
          <h2 className="font-bold">{techStackName}</h2>
        </div>
      </article>
    </Link>
  );
}
