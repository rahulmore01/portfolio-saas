import React from "react";
import UpdateRecommendationForm from "./update-recom-form";

export default function UpdateRecommendation({
  params,
}: {
  params: { recomid: string };
}) {
  return (
    <div className="p-4">
      <UpdateRecommendationForm recomId={params.recomid} />
    </div>
  );
}
