"use client";

import { useGetAdminProfile } from "@/hooks/useGetAdminProfile";
import Image from "next/image";
import { IconBrandLinkedin, IconBrandX } from "@tabler/icons-react";
import Link from "next/link";
import ShimmerButton from "@/components/magicui/shimmer-button";

export default function Navbar() {
  const { data: adminData } = useGetAdminProfile();

  return (
    <div className="mx-auto flex w-full max-w-5xl items-center justify-between py-4">
      {/* Left Side: User Info */}
      <div className="flex items-center gap-2">
        <div className="h-10 w-10 rounded-full">
          <Image
            src={adminData?.adminImg || "/placeholder.jpg"}
            width={40}
            height={40}
            alt={"admin_img"}
            className="h-full w-full rounded-full object-cover"
          />
        </div>
        <div className="flex flex-col items-start justify-center capitalize">
          <h5 className="text-base leading-4">{adminData?.adminName}</h5>
          <h6 className="text-vsm text-gray-500">
            {adminData?.adminOccupation}
          </h6>
        </div>
      </div>

      {/* Right Side: Status and Social Icons */}
      <div className="flex items-center gap-2">
        {/* {adminData?.adminStatus && (
          <div className="hidden gap-2 sm:block sm:flex-row sm:items-center">
            <div className="h-2 w-2 rounded-full bg-green-600"></div>
            <h5 className="text-vsm text-primary-foreground">
              Available for work
            </h5>
          </div>
        )} */}
        <div className="vs:flex-row flex flex-col gap-2">
          {adminData?.adminSocials.map(
            (social) =>
              social.isPublished && (
                <div key={social.id}>
                  <Link
                    href={social.socialHandleLink}
                    className="h-8 w-8 rounded-full"
                  >
                    <Image
                      src={social.socialHandleImg}
                      width={40}
                      height={40}
                      alt={"social_img"}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  </Link>
                </div>
              ),
          )}
        </div>
      </div>
    </div>
  );
}
