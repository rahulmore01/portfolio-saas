import React from "react";

export default function ProjectCardSkeleton() {
  return (
    <div className="relative max-w-[500px] animate-pulse rounded-xl border border-border p-1">
      <div className="relative z-10 flex flex-col gap-40 rounded-lg border border-opacity-5 dark:border-muted">
        <div className="relative h-[260px] w-full max-w-[500px] overflow-hidden rounded-lg bg-gray-300 dark:bg-gray-700">
          {/* Placeholder for image */}
        </div>
      </div>
      <div className="absolute -bottom-9 right-0 flex w-full items-center justify-between">
        <div className="flex space-x-2">
          {/* Placeholders for tags */}
          {[1, 2, 3].map((index) => (
            <div
              key={index}
              className="h-6 w-16 rounded-md bg-gray-300 dark:bg-gray-700"
            ></div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-2">
          {/* Placeholders for buttons/price */}
          <div className="h-8 w-16 rounded-md bg-gray-300 dark:bg-gray-700"></div>
          <div className="h-8 w-8 rounded-md bg-gray-300 dark:bg-gray-700"></div>
        </div>
      </div>
    </div>
  );
}
