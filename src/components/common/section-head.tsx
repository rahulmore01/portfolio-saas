"use client";
import { MoveUpRight } from "lucide-react";
import ButtonWithLink from "./btn-with-link";
import React from "react";
import { usePathname } from "next/navigation";
interface SectionHeadWithBtnProps {
  className?: string;
  title: string;
  description: string;
  href: string;
  btnText: string;
  icon: React.ReactNode; // Accepts any React component, such as an icon
}
interface SectionHeadingProps {
  className?: string;
  title: string;
  description?: string;
}

export const SectionHeadWithBtn: React.FC<SectionHeadWithBtnProps> = ({
  className,
  title,
  description,
  icon,
  href,
  btnText,
}) => {
  const pathname = usePathname();
  // console.log("pathname=>", pathname);
  return (
    <div className={`${className} flex flex-col items-start justify-center`}>
      <div className="flex w-full items-center justify-between">
        <h1 className="font-mukta text-lg font-[500] capitalize text-primary md:text-xl">
          {title}
        </h1>

        {pathname === "/" && (
          <ButtonWithLink
            className="text-vsm flex flex-row-reverse items-center justify-center gap-1 rounded-[8px] border-[0.2px] border-border bg-muted-foreground px-2 py-[6px] font-normal text-primary"
            href={href}
            btnText={btnText}
            // icon={<Plus className="h-3 w-3" strokeWidth={2.5} />}
            icon={<MoveUpRight className="mt-[2px] h-3 w-3" strokeWidth={2} />}
          />
        )}
      </div>

      <h6 className="mt-2 font-mukta text-sm font-[300] text-primary-foreground opacity-80 md:text-base">
        {description}
      </h6>
    </div>
  );
};
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  className,
  title,
  description,
}) => {
  return (
    <div className={`${className} flex flex-col items-start justify-center`}>
      <div className="flex w-full items-center justify-between">
        <h1 className="font-mukta text-lg font-[500] capitalize text-primary md:text-xl">
          {title}
        </h1>
      </div>

      <h6 className="mt-2 font-mukta text-sm font-[300] text-primary-foreground opacity-80 md:text-base">
        {description}
      </h6>
    </div>
  );
};
