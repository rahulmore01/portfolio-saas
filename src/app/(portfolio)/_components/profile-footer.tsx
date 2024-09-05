"use client";
import { DarkModeSwitch } from "@/components/ui/dark-mode-switch";
import { useGetAdminProfile } from "@/hooks/useGetAdminProfile";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { DashedSaperator } from "./ui/saperator";

const ProfileFooter = () => {
  const { data: adminData } = useGetAdminProfile();

  return (
    <footer className="w-full space-y-4">
      <div className="flex flex-col items-center gap-4 pt-8">
        <DarkModeSwitch />
        <div className="flex gap-1">
          {adminData?.adminSocials.map(
            (social) =>
              social.isPublished && (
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
      </div>
      <div className="flex flex-col items-center gap-6">
        <div className="flex justify-center gap-4 font-mukta text-xs font-thin text-primary-foreground">
          <p>
            Favicon by -
            <a
              href="https://www.flaticon.com/"
              className="ml-1 hover:text-primary"
            >
              Flaticon
            </a>
          </p>
          <span className="mx-2 text-[12px]"></span>
          <p>
            Logos by -
            <a href="https://logowik.com/" className="ml-1 hover:text-primary">
              Logowik
            </a>
          </p>
        </div>

        <div className="relative mb-2 mt-6 flex w-full flex-col items-center justify-between gap-1 font-mukta font-thin vs:flex-row vs:gap-0">
          <p className="text-xs text-secondary">
            © 2024. All rights reserved.
          </p>
          <p className="text-xs text-secondary">
            Designed & Developed By
            <Link
              href={
                `${process.env.NEXT_PUBLIC_ADMIN_TWITTER}` ||
                "https://twitter.com/rahulmoreweb3"
              }
              className="ml-1 font-[400] text-primary-foreground"
              target="_blank"
              rel="noreferrer noopener"
            >
              Rahul More
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default ProfileFooter;
