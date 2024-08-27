import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ProjectType } from "@/utils/types/globals";
import CustomCursor from "./ui/custom-cursor";
import { BiDollarCircle } from "react-icons/bi";
import { PiCurrencyDollarBold } from "react-icons/pi";
import TagsWithIcons from "@/components/common/tech-icons-for-tags";
import { VscGithub } from "react-icons/vsc";
import { FcLikePlaceholder } from "react-icons/fc";
import { AiFillLike, AiOutlineLike } from "react-icons/ai";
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
    <div className="relative max-w-[500px] cursor-pointer rounded-xl border border-border p-1">
      <Link
        href={liveLink}
        rel="noreferrer"
        target="_blank"
        className="relative z-10 flex flex-col gap-40 rounded-lg border border-opacity-5 dark:border-muted"
      >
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
      </Link>
      <CustomCursor isVisible={isCursorVisible} projectName={projectName} />
      <div className="absolute -bottom-9 right-0 flex w-full items-center justify-between">
        <TagsWithIcons tags={tags} forProjectCard={true} />
        {isPaid ? (
          <div className="z-10 flex items-baseline space-x-2 rounded-md bg-muted px-2 py-1">
            <p className="text-vsm flex justify-items-center leading-3 text-secondary line-through">
              <PiCurrencyDollarBold className="h-3 w-3" />
              {oldPrice}
            </p>
            <p className="flex justify-items-center text-sm font-semibold leading-4 text-primary-foreground">
              <PiCurrencyDollarBold />
              {newPrice}
            </p>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 opacity-85">
            <div className="z-10 flex items-baseline rounded-md bg-muted px-2 py-1">
              <AiFillLike className="h-4 w-4" />
            </div>
            <Link
              href={githubLink}
              rel="noreferrer"
              target="_blank"
              className="z-10 flex items-baseline rounded-md bg-muted px-2 py-1"
            >
              <VscGithub className="h-4 w-4" />
            </Link>
          </div>
        )}

        {/* <div className="absolute -bottom-9 left-0"> */}
        {/* </div> */}
      </div>
    </div>
  );
}
