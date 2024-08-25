"use client";
import React from "react";
import DashedSaperator from "../ui/dashed-saperator";

const LayoutFooter = () => {
  return (
    <footer className="flex w-full flex-col items-center">
      <DashedSaperator />
      <div className="vs:flex-row vs:gap-0 relative my-2 flex w-full flex-col items-center justify-between gap-1 font-mukta font-thin">
        <p className="text-xs text-secondary">© 2024. All rights reserved.</p>
        <p className="text-xs text-secondary">
          Designed & Developed By
          <span className="ml-1 font-[400] text-primary-foreground">
            Rahul More
          </span>
        </p>
      </div>
    </footer>
  );
};

export default LayoutFooter;
