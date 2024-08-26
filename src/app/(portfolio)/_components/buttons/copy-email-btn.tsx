"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { LuMailCheck } from "react-icons/lu";
import { PiCopySimpleDuotone } from "react-icons/pi";

interface CopyEmailButtonProps {
  className?: string;
}

export function CopyEmailButton({ className = "" }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const email = `${process.env.NEXT_PUBLIC_ADMIN_GMAIL}`;
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true);
      toast({
        title: "📋 Email Copied!",
        description: "You have successfully copied the email address.",
        duration: 2000,
      });
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <Button
      variant="outline"
      onClick={handleCopy}
      className={`flex items-center justify-center gap-2 rounded-md border border-border px-3 py-1 sm:px-4 sm:py-2 sm:text-base ${className}`}
    >
      {copied ? (
        <LuMailCheck className="my-auto h-4 w-4 text-green-500" />
      ) : (
        <PiCopySimpleDuotone className="my-auto h-4 w-4 text-primary-foreground" />
      )}
      <span>{copied ? "Copied" : "Copy Gmail"}</span>
    </Button>
  );
}

export default CopyEmailButton;
