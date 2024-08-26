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
  const techStackNameLower = techStackName.toLowerCase();
  const isSpecialCase =
    techStackNameLower === "nextjs" || techStackNameLower === "framer motion";

  return (
    <div
      className="vs:w-full flex items-center justify-start gap-3 rounded-lg border border-border px-4 py-2 transition-all duration-500 ease-in-out hover:bg-muted dark:bg-card"
      key={id}
    >
      <div className="grid h-9 w-9 place-items-center">
        <Image
          height={40}
          width={40}
          src={techStackImg}
          alt={`${techStackName} logo`}
          className={`h-10 w-10 rounded-sm object-contain pb-1 ${isSpecialCase ? "dark:invert" : ""}`}
        />
      </div>
      <div className="vs:block hidden flex-col gap-[2px] capitalize">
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
