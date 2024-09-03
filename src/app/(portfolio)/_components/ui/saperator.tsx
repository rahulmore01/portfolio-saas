import React from "react";

export function DashedSaperator({ className = "" }: { className?: string }) {
  return (
    <div
      className={`my-10 h-[1px] w-full border-t border-dashed border-border bg-background md:my-14 ${className}`}
    ></div>
  );
}

export function SpacedSaperator() {
  return <div className="h-[1px] w-full py-14"></div>;
}
