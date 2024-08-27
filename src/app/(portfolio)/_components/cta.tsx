import Image from "next/image";
import React from "react";
import ctaImg from "../../../../public/ss.png";
import ButtonWithLink from "@/components/common/btn-with-link";
import CopyEmailButton from "./buttons/copy-email-btn";
import { AiTwotoneMail } from "react-icons/ai";

export function CTA() {
  return (
    <div className="group relative mx-auto my-8 flex w-full max-w-[900px] justify-items-center overflow-hidden rounded-xl border border-border">
      <div className="flex w-full flex-col items-start justify-center space-y-4 rounded-md p-6 text-start md:max-w-[400px] lg:max-w-[500px]">
        <h2 className="text-md font-semibold text-primary sm:text-lg">
          Let's Collaborate?
        </h2>
        <p className="font-base text-sm text-primary-foreground opacity-80 sm:text-base">
          I’m dedicated to turning your vision into reality. Whether you’re
          looking to develop a brand-new application or enhance an existing one,
          I’m here to help.
        </p>
        <div className="flex space-x-4">
          <ButtonWithLink
            btnText="Connect"
            href="/contact"
            className="rounded-md border border-border bg-muted px-3 py-1 sm:px-4 sm:py-2 sm:text-base"
            icon={<AiTwotoneMail className="mr-1 h-4 w-4" />}
          />
          <CopyEmailButton />
        </div>
      </div>
      <div className="absolute -bottom-[220px] -right-28 hidden transform items-center justify-center rounded-md border border-border transition-transform duration-700 ease-in-out group-hover:scale-105 md:block md:h-[400px] md:w-[400px] lg:-right-10">
        <Image
          height={300}
          width={320}
          alt="ctaImg.png"
          src={ctaImg}
          className="h-auto w-full rounded-md object-contain p-1 dark:invert"
        />
      </div>
    </div>
  );
}
