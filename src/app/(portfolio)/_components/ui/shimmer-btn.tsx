import ShimmerButton from "@/components/magicui/shimmer-button";
import React from "react";

export default function ShimmerBtnWrapper() {
  return (
    <ShimmerButton className="px-3 py-2 shadow-2xl">
      <div className="flex items-center justify-center gap-2 whitespace-pre-wrap text-center font-mukta text-[10px] font-light leading-none tracking-tight text-white dark:from-white dark:to-slate-900/10">
        <div className="h-2 w-2 rounded-full bg-green-400"></div>
        Open to Work
      </div>
    </ShimmerButton>
  );
}
