"use client";
import { Button } from "@/components/ui/button";
import React from "react";

interface SocialMediaButtonProps {
  icon: React.ReactNode;
  label: string;
  url: string;
}

const SocialMediaButton: React.FC<SocialMediaButtonProps> = ({
  icon,
  label,
  url,
}) => {
  return (
    <Button variant="outline" onClick={() => window.open(url, "_blank")}>
      {icon}
      {label}
    </Button>
  );
};

export default SocialMediaButton;
