"use client";

import React, { useRef } from "react";
import dynamic from "next/dynamic";

// Dynamically import ReactPlayer to enable client-side rendering only
const ReactPlayer = dynamic(() => import("react-player/lazy"), { ssr: false });

interface VideoPlayerProps {
  videosrc: string;
  isHovered: boolean;
  onReady: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videosrc,
  isHovered,
  onReady,
}) => {
  const playerRef = useRef(null);

  return (
    <div
      className={`absolute inset-0 overflow-hidden rounded-lg transition-opacity duration-300 ${
        isHovered ? "opacity-100" : "opacity-0"
      }`}
    >
      <ReactPlayer
        ref={playerRef}
        url={videosrc}
        width="100%"
        height="100%"
        playing={isHovered}
        loop={true}
        muted={true}
        playsinline={true}
        onReady={onReady}
        config={{
          file: {
            attributes: {
              style: {
                objectFit: "cover",
              },
            },
          },
        }}
        style={{ borderRadius: "inherit" }}
      />
    </div>
  );
};

export default VideoPlayer;
