"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ProjectType } from "@/utils/types/globals";
import CustomCursor from "./ui/custom-cursor";
import { PiCurrencyDollarBold } from "react-icons/pi";
import { VscGithub } from "react-icons/vsc";
import { AiFillLike } from "react-icons/ai";
import VideoPlayer from "@/components/common/video-player";

export default function ProjectCard({
  id,
  projectName,
  tags,
  githubLink,
  liveLink,
  thumbnailLink,
  demoVideoLink,
  isPaid,
  oldPrice,
  newPrice,
}: ProjectType) {
  const [isHovered, setIsHovered] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div className="relative max-w-[500px] cursor-pointer rounded-xl border border-border p-1">
      <Link
        href={`/projects/${id}`}
        className="relative z-10 flex flex-col gap-40 rounded-lg"
      >
        <div
          className="relative w-full max-w-[500px] overflow-hidden"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="aspect-w-16 aspect-h-9 w-full">
            <Image
              width={1920}
              height={1080}
              src={thumbnailLink}
              alt={`${projectName} thumbnail`}
              className={`h-full w-full rounded-lg object-cover shadow-xl transition-opacity duration-300 ${
                isHovered && isVideoReady ? "opacity-0" : "opacity-100"
              }`}
            />
            <VideoPlayer
              videosrc={demoVideoLink}
              isHovered={isHovered}
              onReady={() => setIsVideoReady(true)}
            />
          </div>
        </div>
      </Link>
      <CustomCursor isVisible={isHovered} projectName={projectName} />
      {/* Additional content like tags can be added here if needed */}
    </div>
  );
}
