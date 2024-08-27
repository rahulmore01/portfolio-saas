import { FaRegStar } from "react-icons/fa6";
import { RecommendationCard } from "../cards/recom-card";
import { SectionHeadWithBtn } from "@/components/common/section-head";

interface RecommendationsGridProps {
  recommendationData: {
    recommendersName: string;
    recommendersPosition: string;
    recommendersReview: string;
    recommendersImg: string;
    date: Date;
    recommendersSocialLink: string;
  }[];
}
export function RecommendationsGrid({
  recommendationData,
}: RecommendationsGridProps) {
  return (
    <>
      <SectionHeadWithBtn
        title="Client Feedback"
        description="Hear directly from my clients about their experiences. Discover how I leverage my knowledge and skill-set to build efficient and user-friendly web applications."
        icon={<FaRegStar strokeWidth={1.5} className="h-4 w-4 sm:h-5 sm:w-5" />}
        href="/recommendations"
        btnText="Testimonials"
      />
      <div className="grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-2">
        {recommendationData.map((recommendation) => (
          <RecommendationCard
            key={recommendation.recommendersName}
            {...recommendation}
          />
        ))}
      </div>
    </>
  );
}
