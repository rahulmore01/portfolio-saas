import React from "react";

export default function BlogCardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col items-start justify-center gap-2 rounded-[10px] border border-border p-4 font-mukta">
      <div className="flex w-full items-center justify-between">
        <div className="h-4 w-20 rounded bg-muted-foreground" />
        <div className="flex items-center gap-2">
          <div className="h-4 w-12 rounded bg-muted-foreground" />
          <div className="h-4 w-4 rounded-full bg-muted-foreground" />
        </div>
      </div>

      <div className="w-full space-y-2">
        <div className="h-6 w-3/4 rounded bg-muted-foreground" />
        <div className="h-4 w-full rounded bg-muted-foreground" />
        <div className="h-4 w-5/6 rounded bg-muted-foreground" />
      </div>

      <div className="mt-2 flex w-full items-center justify-between">
        <div className="h-8 w-24 rounded bg-muted-foreground" />
        <div className="flex gap-2">
          <div className="h-6 w-6 rounded-full bg-muted-foreground" />
          <div className="h-6 w-6 rounded-full bg-muted-foreground" />
        </div>
      </div>
    </div>
  );
}
