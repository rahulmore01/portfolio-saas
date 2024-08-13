import React from "react";

interface TechDetail {
  techName: string;
  techImgLink: string;
}

interface TechStackCardProps {
  title: string;
  techArray: TechDetail[];
}

const TechStackCard: React.FC<TechStackCardProps> = ({ title, techArray }) => {
  return (
    <div className="flex items-center mb-4">
      <span className="font-semibold">{title}:</span>
      <div className="flex ml-4">
        {techArray.map(({ techName, techImgLink }) => (
          <img
            key={techName}
            src={techImgLink}
            alt={techName}
            className="h-8 w-8 m-2"
          />
        ))}
      </div>
    </div>
  );
};

export default TechStackCard;
