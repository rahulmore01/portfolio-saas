import { DarkModeSwitch } from "@/components/ui/dark-mode-switch";
import { AiTwotoneHome } from "react-icons/ai";
import { PiBookmarksSimpleDuotone, PiUserDuotone } from "react-icons/pi";
import { PiShoppingCartSimpleDuotone } from "react-icons/pi";
import { PiPhoneDuotone } from "react-icons/pi";
import { PiMonitorDuotone } from "react-icons/pi";
import { PiStackDuotone } from "react-icons/pi";
import { PiArticleDuotone } from "react-icons/pi";

export const sidebarLinks = [
  {
    title: "Home",
    icon: <AiTwotoneHome className="h-full w-full" />,
    href: "/home",
  },
  {
    title: "About",
    icon: <PiUserDuotone className="h-full w-full" />,
    href: "/about",
  },
  {
    title: "Blogs",
    icon: <PiArticleDuotone className="h-full w-full" />,
    href: "/blogs",
  },
  {
    title: "Products",
    icon: <PiShoppingCartSimpleDuotone className="h-full w-full" />,
    href: "/shop",
  },
  {
    title: "Tech-Stack",
    icon: <PiStackDuotone className="h-full w-full" />,
    href: "/tech-stack",
  },
  {
    title: "Projects",
    icon: <PiMonitorDuotone className="h-full w-full" />,
    href: "/projects",
  },
  {
    title: "Contact",
    icon: <PiPhoneDuotone className="h-full w-full" />,
    href: "/contact",
  },
  {
    title: "Resources",
    icon: <PiBookmarksSimpleDuotone className="h-full w-full" />,
    href: "/resources",
  },
  {
    title: "Mode",
    icon: <DarkModeSwitch />,
  },
];
