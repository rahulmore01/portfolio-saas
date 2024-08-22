"use client";

import { FollowerPointerCard } from "@/components/aceternity/following-pointer";
import { useGetAdminProfile } from "@/hooks/useGetAdminProfile";
import { useGetAllProjects } from "@/hooks/useGetAllProjects";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
interface Project {
  id: string;
  projectName: string;
  projectDesc: string;
  tags: string[];
  publishingDate: Date;
  demoVideoLink: string;
  githubLink: string;
  liveLink: string;
  likes: number;
  thumbnailLink: string;
  isPaid: boolean;
  oldPrice: string;
  newPrice: string;
  isCompleted: boolean;
}

export function FollowingPointerProjectCard() {
  const { data: projectsData } = useGetAllProjects();
  //   const { data: adminData } = useGetAdminProfile();

  const currentProjectsData =
    projectsData?.filter((project) => !project.isCompleted) || [];

  return (
    <div className="mx-auto w-80">
      {currentProjectsData.length > 0 ? (
        currentProjectsData.map((project) => (
          <FollowerPointerCard
            key={project?.id}
            title={<TitleComponent title={`${project?.projectName}`} />}
          >
            <div className="relative h-full cursor-pointer overflow-hidden rounded-xl border border-border p-1 transition duration-200 hover:shadow-xl">
              <div className="aspect-w-16 relative w-full overflow-hidden rounded-lg bg-gray-100">
                <ErrorBoundary fallback={<div>Something went wrong</div>}>
                  <Image
                    height={250}
                    width={400}
                    alt="demo video"
                    src={`${project?.thumbnailLink}`}
                    // src={project.demoVideoLink}
                    className="object-cover transition duration-200"
                  />
                </ErrorBoundary>
              </div>
            </div>
          </FollowerPointerCard>
        ))
      ) : (
        <p>No projects available</p>
      )}
    </div>
  );
}

const TitleComponent = ({ title }: { title: string }) => (
  <div className="flex items-center">{title}</div>
);
