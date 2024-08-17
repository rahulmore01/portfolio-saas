import React from "react";

interface TechStackCardProps {
  id: string;
  techStackName: string;
  techStackImg: string;
  techStackTags: string[];
  isPublished: boolean;
}

const TechStackCard: React.FC<TechStackCardProps> = ({
  techStackName,
  techStackImg,
  techStackTags,
  isPublished,
}) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <div className="flex flex-col items-center">
        <img
          src={techStackImg}
          alt={`${techStackName} logo`}
          className="w-20 h-20 object-contain mb-4"
        />
        <h3 className="text-xl font-semibold">{techStackName}</h3>
        <div className="mt-2 flex flex-wrap justify-center space-x-2">
          {techStackTags.map((tag) => (
            <span
              key={tag}
              className="bg-gray-200 text-gray-700 text-xs font-medium mr-2 px-2.5 py-0.5 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
        {isPublished && (
          <span className="mt-2 text-green-500 text-sm font-medium">
            Published
          </span>
        )}
      </div>
    </div>
  );
};

export default TechStackCard;
