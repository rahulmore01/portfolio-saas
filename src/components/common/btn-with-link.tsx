import React from "react";
import Link from "next/link";
import { buttonVariants } from "../ui/button";

type ButtonWithLinkProps = {
  className?: string;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  href: string;
  btnText?: string;
  newTab?: boolean;
  icon?: React.ReactNode;
};

const ButtonWithLink: React.FC<ButtonWithLinkProps> = ({
  className = "",
  variant = "default",
  href = "",
  btnText = "Click Here",
  newTab = false,
  icon = null,
}) => {
  return (
    <Link
      className={`${className} ${buttonVariants({ variant })} rounded-[11px]`}
      href={href}
      target={newTab ? "_blank" : "_self"}
      rel={newTab ? "noopener noreferrer" : undefined}
      type="submit"
    >
      {icon}
      {btnText}
    </Link>
  );
};

export default ButtonWithLink;
