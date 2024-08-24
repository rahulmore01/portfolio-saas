"use client";
import { useGetAllRecommendations } from "@/hooks/useGetAllRecommendations";
import Link from "next/link";
import React from "react";

export default function Recommendations() {
  const { data: recommendationData } = useGetAllRecommendations();

  if (!recommendationData) {
    return <div>Loading...</div>;
  }

  if (recommendationData.length === 0) {
    return <div>No recommendations found.</div>;
  }

  return (
    <div className="space-y-6">
      {recommendationData.map((recommendation) => (
        <Link
          href={`/cms/recom/${recommendation.id}`}
          key={recommendation.id}
          className="rounded-md border p-4 shadow-sm"
        >
          <div className="flex items-center space-x-4">
            <img
              src={recommendation.recommendersImg}
              alt={recommendation.recommendersName}
              className="h-16 w-16 rounded-full object-cover"
            />
            <div>
              <h3 className="text-lg font-semibold">
                {recommendation.recommendersName}
              </h3>
              <p className="text-sm text-gray-500">
                {recommendation.recommendersPosition}
              </p>
            </div>
          </div>
          <p className="mt-4 text-gray-700">
            {recommendation.recommendersReview}
          </p>
          <a
            href={recommendation.recommendersSocialLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-blue-500 hover:underline"
          >
            View Profile
          </a>
          <p className="mt-2 text-sm text-gray-400">
            {new Date(recommendation.date).toLocaleDateString()}
          </p>
        </Link>
      ))}
    </div>
  );
}
