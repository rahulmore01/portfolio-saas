import React from "react";

import { FloatingDock } from "@/components/aceternity/floating-doc";
import { sidebarLinks } from "./sidebar-links";

export function FloatingDockWrapper() {
  return (
    <div className="fixed bottom-4 flex w-full flex-col items-center justify-center">
      <FloatingDock items={sidebarLinks} />
    </div>
  );
}
