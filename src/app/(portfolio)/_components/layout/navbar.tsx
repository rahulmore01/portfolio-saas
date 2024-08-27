"use client";

import { useGetAdminProfile } from "@/hooks/useGetAdminProfile";
import Image from "next/image";
import Link from "next/link";
import { DarkModeSwitch } from "@/components/ui/dark-mode-switch";
import { truncateStringAfterWords } from "@/utils/functions/common/truncate-string-after-words";

export default function Navbar() {
  const { data: adminData } = useGetAdminProfile();

  return (
    <div className="mx-auto mb-10 mt-2 flex w-full max-w-5xl items-center justify-between border-b border-dashed border-border py-4 md:mb-14 md:mt-4">
      {/* Left Side: User Info */}
      <div className="flex items-center gap-2">
        <div className="h-9 w-9 rounded-full">
          <Image
            src={adminData?.adminImg || "placeholder.jpg"}
            width={40}
            height={40}
            alt={"admin_img"}
            className="h-full w-full rounded-full object-cover"
          />
        </div>
        <div className="flex flex-col items-start justify-center gap-1 font-mukta capitalize">
          <h5 className="text-base leading-4 text-primary">
            {adminData?.adminName}
          </h5>
          <h6 className="text-vsm font-thin leading-3 text-secondary">
            {truncateStringAfterWords(adminData?.adminOccupation || "", 5)}
          </h6>
        </div>
      </div>

      {/* Right Side: Status and Social Icons */}
      <div className="flex items-center gap-2">
        <div className="vs:flex-row vs:flex hidden gap-1">
          {adminData?.adminSocials.map(
            (social, index) =>
              social.isPublished &&
              index < 3 &&
              index > 0 && (
                <div key={social.id} className="relative">
                  <Link
                    href={social.socialHandleLink}
                    className="block h-8 w-8 rounded-full"
                  >
                    <Image
                      src={social.socialHandleImg}
                      width={40}
                      height={40}
                      alt={"social_img"}
                      className="h-8 w-8 rounded-full object-cover opacity-90 invert transition duration-300 ease-in-out dark:opacity-70 dark:invert-0"
                    />
                    <span className="z-5 absolute inset-0 rounded-full bg-black/[0.01] opacity-0 bg-blend-luminosity blur-md transition-opacity duration-300 ease-in-out hover:opacity-30 dark:bg-white"></span>
                  </Link>
                </div>
              ),
          )}
        </div>
        <span className="h-8 w-[1px] border-r border-border"></span>
        <DarkModeSwitch />
      </div>
    </div>
  );
}
