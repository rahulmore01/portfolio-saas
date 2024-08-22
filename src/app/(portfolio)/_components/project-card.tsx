import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { FolderGit } from "lucide-react";
import { truncateStringAfterWords } from "@/utils/functions/common/truncate-string-after-words";
import { ProjectType } from "@/utils/types/globals";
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
}: ProjectType) {
  return (
    <Link href={"#"}>
      <div className="group relative max-w-[400px]">
        {/* Blurred background */}
        <div className="absolute inset-0 z-0 mx-auto mt-6 w-full max-w-[320px] rounded-full bg-purple-600 opacity-0 blur-2xl transition-opacity duration-1000 group-hover:opacity-100"></div>

        {/* Card content */}
        <div className="relative z-10 flex flex-col gap-40">
          <div className="relative h-[200px] w-full max-w-[400px] overflow-hidden">
            <Image
              width={400}
              height={400}
              src={thumbnailLink}
              alt={`${projectName} thumbnail`}
              className="mx-auto h-full w-full max-w-[350px] rounded-[5px] shadow-xl transition-transform duration-500"
            />
          </div>
          <div className="absolute -bottom-20 flex w-full max-w-[400px] flex-col gap-0 rounded-[16px] border border-neutral-800/5 px-4 py-3 backdrop-blur-2xl backdrop-saturate-150 dark:border-white/5">
            <div className="flex items-center justify-between">
              <h2 className="text-md font-mukta font-semibold capitalize opacity-90 sm:text-lg">
                {projectName}
              </h2>
              <FolderGit className="h-5 w-5" />
            </div>
            <h5 className="font-mukta text-sm font-light leading-5 opacity-60">
              {truncateStringAfterWords(projectDesc, 16)}
            </h5>
          </div>
        </div>
      </div>
    </Link>
  );
}
