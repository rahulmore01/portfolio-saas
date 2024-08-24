import Image from "next/image";
import React from "react";

interface TechStackCardProps {
  id: string;
  techStackName: string;
  techStackImg: string;
  techStackTags: string[];
  isPublished: boolean;
}

const TechStackCard: React.FC<TechStackCardProps> = ({
  id,
  techStackName,
  techStackImg,
  techStackTags,
}) => {
  const isNextJS = techStackName.toLowerCase() === "nextjs";

  return (
    <div
      className="flex w-full items-center justify-start gap-3 rounded-xl border border-border px-4 py-2 transition-all duration-500 ease-in-out hover:bg-muted dark:bg-card"
      key={id}
    >
      <div className="grid h-9 w-9 place-items-center">
        {isNextJS ? (
          <Image
            height={40}
            width={40}
            src={techStackImg}
            alt={`${techStackName} logo`}
            className="h-auto w-full object-contain dark:invert"
          />
        ) : (
          <img
            src={techStackImg}
            alt={`${techStackName} logo`}
            className="h-auto w-full object-contain"
          />
        )}
      </div>
      <div className="flex flex-col gap-[2px] capitalize">
        <h3 className="text-sm font-normal text-primary">{techStackName}</h3>
        {techStackTags.length > 0 && (
          <h5 className="text-[10px] font-light text-primary-foreground md:text-xs">
            {techStackTags[0]}
          </h5>
        )}
      </div>
    </div>
  );
};

export default TechStackCard;
