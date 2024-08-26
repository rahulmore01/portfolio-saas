"use client";
import { useGetAllRecommendations } from "@/hooks/useGetAllRecommendations";
import React from "react";
import { RecommendationsGrid } from "../_components/grids/recom-grid";

export default function Recommendations() {
  const { data: recommendationData } = useGetAllRecommendations();

  if (!recommendationData) {
    return <div>Loading...</div>;
  }

  if (recommendationData.length === 0) {
    return <div>No recommendations found.</div>;
  }

  return (
    <div className="h-full">
      {recommendationData?.length ? (
        <RecommendationsGrid recommendationData={recommendationData} />
      ) : (
        <p className="text-sm text-muted-foreground">
          No recommendation found.
        </p>
      )}
    </div>
  );
}
