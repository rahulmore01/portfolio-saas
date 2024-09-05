"use client";

import React, { useState } from "react";
import { useGetAdminProfile } from "@/hooks/useGetAdminProfile";
import Image from "next/image";
import { MdOutlineLocationOn, MdOutlineWorkHistory } from "react-icons/md";
import { AiTwotoneMail } from "react-icons/ai";
import { PiDownloadDuotone } from "react-icons/pi";
import Link from "next/link";
import ButtonWithLink from "@/components/common/btn-with-link";
import { truncateStringAfterWords } from "@/utils/functions/common/truncate-string-after-words";
import CustomCursor from "../../_components/ui/custom-cursor";
import { ProfileSectionSkeleton } from "./loading";

export function ProfileSection() {
  const { data: adminData, isLoading: isLoadingProfile } = useGetAdminProfile();
  const [isCursorVisible, setCursorVisible] = useState(false);

  const truncatedBio = adminData?.adminBio
    ? truncateStringAfterWords(adminData.adminBio, 55)
    : "";

  const expInYears: number = 1;

  if (isLoadingProfile) {
    return <ProfileSectionSkeleton />;
  }

  return (
    <div className="mx-auto flex w-full flex-col justify-items-center gap-4 overflow-hidden rounded-xl border border-border p-4 sm:flex-row md:gap-8 md:p-6">
      <Link
        href={adminData?.adminSocials[1]?.socialHandleLink || ""}
        className="h-full w-full max-w-[230px] rounded-xl"
        onMouseEnter={() => setCursorVisible(true)}
        onMouseLeave={() => setCursorVisible(false)}
        target="_blank"
        rel="noreferrer"
      >
        <Image
          height={230}
          width={230}
          alt="admin_img.png"
          src={adminData?.adminImg || ""}
          className="my-auto h-[230px] w-full max-w-[230px] rounded-2xl object-contain"
        />
        <CustomCursor isVisible={isCursorVisible} projectName={"Rahul"} />
      </Link>
      <div className="flex w-full flex-col items-start justify-center space-y-3 rounded-md text-start sm:max-w-[400px] md:max-w-full">
        <div className="flex w-full flex-col items-start justify-center md:flex-row md:items-center md:justify-between">
          <h2 className="mb-2 text-md font-semibold capitalize text-primary sm:text-lg md:mb-0">
            Hey! I am Rahul
          </h2>
          <div className="flex gap-2 text-sm font-thin text-primary-foreground">
            <div className="flex items-center gap-1">
              <MdOutlineWorkHistory className="h-4 w-4" />
              {expInYears}+ Yr
            </div>
            <div className="flex items-center gap-1">
              <MdOutlineLocationOn className="h-4 w-4" />
              {adminData?.adminLocation}
            </div>
          </div>
        </div>

        <p className="font-base text-sm text-primary-foreground opacity-80 sm:text-base">
          {truncatedBio.length > 35 && (
            <span className="md:hidden">
              {truncateStringAfterWords(truncatedBio, 35)}
            </span>
          )}
          <span className="hidden md:block">{truncatedBio}</span>
        </p>
        <div className="flex justify-items-center gap-4 pt-2">
          <ButtonWithLink
            btnText="Connect"
            href="/contact"
            className="rounded-md border border-border bg-muted px-3 py-1 sm:px-4 sm:py-2 sm:text-base"
            icon={<AiTwotoneMail className="mr-1 h-4 w-4" />}
          />
          <ButtonWithLink
            btnText="Resume"
            href={adminData?.adminResume || ""}
            className="rounded-md border border-border px-3 py-1 sm:px-4 sm:py-2 sm:text-base"
            icon={<PiDownloadDuotone className="mr-1 h-4 w-4" />}
          />
        </div>
      </div>
    </div>
  );
}
