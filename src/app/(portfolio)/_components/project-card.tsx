import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"; // Assuming you have ShadCN components set up
import { Badge } from "@/components/ui/badge"; // ShadCN badge component
import Link from "next/link";
import Image from "next/image";
import { FolderGit } from "lucide-react";

function truncateStringAfterWords(str: string, numWords: number) {
  const wordsArray = str.split(" ");
  if (wordsArray.length <= numWords) {
    return str;
  }
  const truncated = wordsArray.slice(0, numWords).join(" ");
  return truncated + "...";
}

export default function ProjectCard({
  id,
  projectName,
  projectDesc,
  tags,
  githubLink,
  liveLink,
  demoVideoLink,
  likes,
  thumbnailLink,
  isPaid,
  oldPrice,
  newPrice,
  isCompleted,
}: {
  id: string;
  projectName: string;
  projectDesc: string;
  tags: string[];
  githubLink: string;
  liveLink: string;
  demoVideoLink: string;
  likes: number;
  thumbnailLink: string;
  isPaid: boolean; // Add the `?` if these fields are optional
  oldPrice: string;
  newPrice: string;
  isCompleted: boolean;
  publishingDate: Date;
}) {
  return (
    <Link href={"#"}>
      {/* <Link href={liveLink}> */}
      <div className="group relative flex max-w-[400px] flex-col gap-40">
        <div className="relative h-[200px] w-full max-w-[400px] overflow-hidden">
          {/* White blur overlay */}
          <Image
            width={400}
            height={400}
            src={thumbnailLink}
            alt={`${projectName} thumbnail`}
            className="z-10 mx-auto mb-2 h-full w-full max-w-[350px] rounded-[5px] shadow-xl"
          />
        </div>
        <div className="absolute -bottom-24 flex w-full max-w-[400px] flex-col gap-2 rounded-[16px] border border-neutral-800/5 px-4 py-3 backdrop-blur-2xl backdrop-saturate-150 dark:border-white/5">
          <div className="flex items-center justify-between">
            <h2 className="font-mukta text-lg font-semibold capitalize opacity-90 sm:text-lg">
              {projectName}
            </h2>
            <FolderGit className="h-5 w-5" />
          </div>

          <h5 className="font-mukta text-sm font-light leading-5 opacity-60">
            {truncateStringAfterWords(projectDesc, 16)}
          </h5>
        </div>

        <div className="absolute inset-0 -z-50 mx-auto mt-4 w-full max-w-[320px] rounded-full bg-purple-600 opacity-0 blur-2xl transition-opacity duration-1000 group-hover:opacity-100"></div>
      </div>
    </Link>
  );
}
