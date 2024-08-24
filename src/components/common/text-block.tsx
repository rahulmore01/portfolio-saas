import { MoveUpRight } from "lucide-react";
import ButtonWithLink from "./btn-with-link";
import React from "react";

interface TextBlockProps {
  className?: string;
  title: string;
  description: string;
  href: string;
  btnText: string;
  icon: React.ReactNode; // Accepts any React component, such as an icon
}

export const TextBlock: React.FC<TextBlockProps> = ({
  className,
  title,
  description,
  icon,
  href,
  btnText,
}) => {
  return (
    <div className={`${className} flex flex-col items-start justify-center`}>
      <span className="h-6 w-6 text-primary-foreground">{icon}</span>
      <div className="flex w-full items-center justify-between">
        <h1 className="font-mukta text-lg font-[500] capitalize text-primary md:text-xl">
          {title}
        </h1>
        <ButtonWithLink
          className="text-vsm flex flex-row-reverse items-center justify-center gap-1 rounded-[8px] border-[0.2px] border-border bg-muted-foreground px-2 py-[6px] font-normal text-primary"
          href={href}
          btnText={btnText}
          // icon={<Plus className="h-3 w-3" strokeWidth={2.5} />}
          icon={<MoveUpRight className="mt-[2px] h-3 w-3" strokeWidth={2} />}
        />
      </div>

      <h6 className="mt-2 font-mukta text-sm font-[300] text-primary-foreground opacity-80 md:text-base">
        {description}
      </h6>
    </div>
  );
};
