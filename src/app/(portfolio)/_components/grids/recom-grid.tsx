import { RecommendationCard } from "../cards/recom-card";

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
    <div className="my-14 grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-2">
      {recommendationData.map((recommendation) => (
        <RecommendationCard
          key={recommendation.recommendersName}
          {...recommendation}
        />
      ))}
    </div>
  );
}
