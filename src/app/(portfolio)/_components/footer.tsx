"use client";
import { DarkModeSwitch } from "@/components/ui/dark-mode-switch";
import { useGetAdminProfile } from "@/hooks/useGetAdminProfile";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  const { data: adminData } = useGetAdminProfile();

  return (
    <footer className="w-full">
      <div className="flex flex-col items-center gap-4">
        <DarkModeSwitch />
        <div className="vs:flex-row vs:flex hidden gap-1">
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
                      className="h-8 w-8 rounded-full object-cover opacity-90 invert transition duration-300 ease-in-out dark:invert-0"
                    />
                    <span className="absolute inset-0 z-10 rounded-full opacity-0 bg-blend-luminosity blur-lg transition-opacity duration-300 ease-in-out hover:opacity-80 dark:bg-white"></span>
                  </Link>
                </div>
              ),
          )}
        </div>
      </div>
      <div className="mt-8 flex flex-col items-center gap-4">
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

        <div className="relative mt-4 flex w-full items-center justify-between font-mukta font-thin">
          <p className="text-xs text-secondary">
            © 2024. All rights reserved.
          </p>
          <p className="text-xs text-secondary">
            Designed & Developed By Rahul More
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
