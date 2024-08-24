import { formatDate } from "@/utils/functions/common/format-date";
import { useState } from "react";
import CustomCursor from "../ui/custom-cursor";
import Image from "next/image";
import StyledWord from "../style-word";

interface RecommendationCardProps {
  recommendersName: string;
  recommendersPosition: string;
  recommendersReview: string;
  recommendersImg: string;
  date: Date;
  recommendersSocialLink: string;
}

export function RecommendationCard({
  recommendersName,
  recommendersPosition,
  recommendersReview,
  recommendersImg,
  date,
  recommendersSocialLink,
}: RecommendationCardProps) {
  const formattedDate = formatDate(date);
  const [isCursorVisible, setCursorVisible] = useState(false);

  return (
    <div
      className="flex flex-col overflow-hidden rounded-lg border border-border"
      onMouseEnter={() => setCursorVisible(true)}
      onMouseLeave={() => setCursorVisible(false)}
    >
      <div className="flex items-center justify-between border-b border-dashed border-border px-4 py-3">
        <div className="flex items-center justify-center">
          <Image
            height={40}
            width={40}
            src={recommendersImg}
            alt={recommendersName}
            className="mr-4 h-10 w-10 rounded-full border border-border"
          />
          <div className="h-auto w-full space-y-1">
            <h3 className="text-base font-semibold leading-4 text-primary">
              {recommendersName}
            </h3>
            <p className="text-vsm w-full max-w-[240px] truncate font-normal text-primary-foreground">
              {recommendersPosition}
            </p>
          </div>
        </div>
        <div className="text-vsm vsm:block hidden text-end font-[200] text-primary-foreground">
          {formattedDate}
        </div>
      </div>

      <div className="p-4">
        <p className="text-sm font-[300] text-primary-foreground opacity-80">
          {recommendersReview}
        </p>
      </div>

      <CustomCursor
        isVisible={isCursorVisible}
        projectName={recommendersName}
      />
    </div>
  );
}
