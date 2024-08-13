"use client";

import React from "react";
import ResourceCard from "../_components/resource-card";

// Define types for props
interface Resource {
  id: number;
  categoryName: string;
  categoryImg: string;
  resources: {
    resourceLink1: string;
    resourceLink2: string;
    resourceLink3: string;
  };
}

const resourcesData: Resource[] = [
  {
    id: 1,
    categoryName: "Node.js",
    categoryImg: "https://example.com/nodejs.jpg",
    resources: {
      resourceLink1: "https://nodejs.org/en/docs/",
      resourceLink2: "https://www.npmjs.com/",
      resourceLink3:
        "https://www.digitalocean.com/community/tutorial_series/node-js-tutorials",
    },
  },
  {
    id: 2,
    categoryName: "Next.js",
    categoryImg: "https://example.com/nextjs.jpg",
    resources: {
      resourceLink1: "https://nextjs.org/docs",
      resourceLink2: "https://www.vercel.com/blog/introducing-nextjs",
      resourceLink3:
        "https://www.youtube.com/playlist?list=PLpM0t2q_Y9F1NpW0noyGT3PZQfgh_Ockx",
    },
  },
  {
    id: 3,
    categoryName: "React.js",
    categoryImg: "https://example.com/nextjs.jpg",
    resources: {
      resourceLink1: "https://nextjs.org/docs",
      resourceLink2: "https://www.vercel.com/blog/introducing-nextjs",
      resourceLink3:
        "https://www.youtube.com/playlist?list=PLpM0t2q_Y9F1NpW0noyGT3PZQfgh_Ockx",
    },
  },
];

export default function ResourcesPage() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
      {resourcesData.map((resource) => (
        <ResourceCard
          key={resource.id}
          categoryImg={resource.categoryImg}
          categoryName={resource.categoryName}
          categoryId={resource.id}
        />
      ))}
    </div>
  );
}
