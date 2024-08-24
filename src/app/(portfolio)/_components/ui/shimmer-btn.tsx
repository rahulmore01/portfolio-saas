import ShimmerButton from "@/components/magicui/shimmer-button";
import React from "react";

export default function ShimmerBtnWrapper() {
  return (
    <ShimmerButton className="mb-4 px-3 py-2 shadow-2xl">
      <div className="flex items-center justify-center gap-2 whitespace-pre-wrap text-center font-mukta text-[10px] font-light leading-none tracking-tight text-white dark:from-white dark:to-slate-900/10">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
        </span>
        Open to Work
      </div>
    </ShimmerButton>
  );
}
