"use client";
import Link from "next/link";
import React from "react";
import DashedSaperator from "../ui/dashed-saperator";
import { FloatingDockItemsList } from "../floating-dock-items-list";

const LayoutFooter = () => {
  return (
    <footer className="flex w-full flex-col items-center gap-4">
      <div className="vs:flex-row vs:gap-0 relative flex w-full flex-col items-center justify-between gap-1 font-mukta font-thin">
        <p className="text-xs text-secondary">© 2024. All rights reserved.</p>
        <p className="text-xs text-secondary">
          Designed & Developed By Rahul More
        </p>
      </div>
    </footer>
  );
};

export default LayoutFooter;
