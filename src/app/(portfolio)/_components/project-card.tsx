import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ProjectType } from "@/utils/types/globals";
import CustomCursor from "./ui/custom-cursor";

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
  const [isCursorVisible, setCursorVisible] = useState(false);

  return (
    <Link
      href={liveLink}
      rel="noreferrer"
      target="_blank"
      className="relative max-w-[500px] cursor-pointer rounded-xl border border-border p-1"
    >
      <div className="relative z-10 flex flex-col gap-40 rounded-lg border border-opacity-5">
        <div
          className="relative h-auto w-full max-w-[500px] overflow-hidden"
          onMouseEnter={() => setCursorVisible(true)}
          onMouseLeave={() => setCursorVisible(false)}
        >
          <Image
            width={400}
            height={400}
            src={thumbnailLink}
            alt={`${projectName} thumbnail`}
            className="mx-auto h-full w-full max-w-[500px] rounded-lg shadow-xl"
          />
        </div>
      </div>
      <CustomCursor isVisible={isCursorVisible} projectName={projectName} />
    </Link>
  );
}
