"use client";
import React from "react";

import { FloatingDock } from "@/components/aceternity/floating-doc";
import { FloatingDockItemsList } from "../floating-dock-items-list";

export function FloatingDockWrapper() {
  return (
    <div className="fixed bottom-4 z-20 flex w-full justify-center">
      {/* <div className="fixed bottom-4 z-20 flex w-full items-center justify-center"> */}
      <FloatingDock items={FloatingDockItemsList} />
    </div>
  );
}
