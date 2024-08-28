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
// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { ProjectType } from "@/utils/types/globals";
// import CustomCursor from "./ui/custom-cursor";
// import { PiCurrencyDollarBold } from "react-icons/pi";
// import TagsWithIcons from "@/components/common/tech-icons-for-tags";
// import { VscGithub } from "react-icons/vsc";
// import { AiFillLike } from "react-icons/ai";
// import VideoPlayer from "@/components/common/video-player";

// export default function ProjectCard({
//   id,
//   projectName,
//   tags,
//   githubLink,
//   liveLink,
//   thumbnailLink,
//   demoVideoLink,
//   isPaid,
//   oldPrice,
//   newPrice,
// }: ProjectType) {
//   const [isHovered, setIsHovered] = useState(false);
//   const [isVideoReady, setIsVideoReady] = useState(false);

//   const handleMouseEnter = () => {
//     setIsHovered(true);
//   };

//   const handleMouseLeave = () => {
//     setIsHovered(false);
//   };

//   return (
//     <div className="relative max-w-[500px] cursor-pointer rounded-xl border border-border p-1">
//       <Link
//         href={`/projects/${id}`}
//         // href={liveLink}
//         rel="noreferrer"
//         // target="_blank"
//         className="relative z-10 flex flex-col gap-40 rounded-lg"
//       >
//         <div
//           className="relative w-full max-w-[500px] overflow-hidden"
//           onMouseEnter={handleMouseEnter}
//           onMouseLeave={handleMouseLeave}
//         >
//           <div className="aspect-w-16 aspect-h-9 w-full">
//             <Image
//               width={1920}
//               height={1080}
//               src={thumbnailLink}
//               alt={`${projectName} thumbnail`}
//               className={`h-full w-full rounded-lg object-cover shadow-xl transition-opacity duration-300 ${
//                 isHovered && isVideoReady ? "opacity-0" : "opacity-100"
//               }`}
//             />
//             <VideoPlayer
//               videosrc={demoVideoLink}
//               isHovered={isHovered}
//               onReady={() => setIsVideoReady(true)}
//             />
//           </div>
//         </div>
//       </Link>
//       <CustomCursor isVisible={isHovered} projectName={projectName} />
//       <div className="absolute -bottom-9 right-0 flex w-full items-center justify-between">
//         <TagsWithIcons tags={tags} forProjectCard={true} />
//         {isPaid ? (
//           <div className="z-10 flex items-baseline space-x-2 rounded-md bg-muted px-2 py-1">
//             <p className="text-vsm flex justify-items-center leading-3 text-secondary line-through">
//               <PiCurrencyDollarBold className="h-3 w-3" />
//               {oldPrice}
//             </p>
//             <p className="flex justify-items-center text-sm font-semibold leading-4 text-primary-foreground">
//               <PiCurrencyDollarBold />
//               {newPrice}
//             </p>
//           </div>
//         ) : (
//           <div className="flex items-center justify-center gap-2 opacity-85">
//             <div className="z-10 flex items-baseline rounded-md bg-muted px-2 py-1">
//               <AiFillLike className="h-4 w-4" />
//             </div>
//             <Link
//               href={githubLink}
//               rel="noreferrer"
//               target="_blank"
//               className="z-10 flex items-baseline rounded-md bg-muted px-2 py-1"
//             >
//               <VscGithub className="h-4 w-4" />
//             </Link>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
