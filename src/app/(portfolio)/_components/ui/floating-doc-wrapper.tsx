"use client";
import React from "react";

import { FloatingDock } from "@/components/aceternity/floating-doc";
import { sidebarLinks } from "../sidebar-links";

export function FloatingDockWrapper() {
  return (
    <div className="fixed bottom-4 z-20 mx-auto flex w-full max-w-5xl">
      <FloatingDock items={sidebarLinks} />
    </div>
  );
}
