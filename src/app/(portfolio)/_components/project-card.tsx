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
  console.log("tags=>", tags);
  return (
    <Link href={`/cms/projects/${id}`}>
      <div className="flex max-w-[400px] flex-col gap-4 rounded-xl border p-4">
        <div className="w-full max-w-[400px]">
          <Image
            width={400}
            height={400}
            src={thumbnailLink}
            alt={`${projectName} thumbnail`}
            className="mb-2 h-auto w-full rounded-xl"
          />
        </div>

        <div className="flex w-full max-w-[400px] flex-col gap-2">
          <div className="flex items-center justify-between">
            <h2 className="text-md sm:text-md font-mukta font-semibold capitalize opacity-80">
              {projectName}
            </h2>
            <FolderGit />
          </div>

          <h5 className="gree font-mukta text-base font-thin leading-5">
            {truncateStringAfterWords(projectDesc, 20)}
          </h5>
        </div>
      </div>
    </Link>
  );
}
