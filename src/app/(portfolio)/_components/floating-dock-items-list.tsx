import {
  PiBookmarksSimpleDuotone,
  PiDiamondsFourDuotone,
  PiEnvelopeSimpleDuotone,
  PiMouseSimpleDuotone,
  PiUserDuotone,
} from "react-icons/pi";
import { PiShoppingCartSimpleDuotone } from "react-icons/pi";
import { PiMonitorDuotone } from "react-icons/pi";
import { PiStackDuotone } from "react-icons/pi";
import { PiArticleDuotone } from "react-icons/pi";

export const FloatingDockItemsList = [
  {
    title: "Profile",
    icon: <PiDiamondsFourDuotone className="h-full w-full" />,
    href: "/",
  },
  {
    title: "Projects",
    icon: <PiMonitorDuotone className="h-full w-full" />,
    href: "/projects",
  },
  {
    title: "Shop",
    icon: <PiShoppingCartSimpleDuotone className="h-full w-full" />,
    href: "/shop",
  },
  {
    title: "Blogs",
    icon: <PiArticleDuotone className="h-full w-full" />,
    href: "/blogs",
  },
  {
    title: "Tech-Stack",
    icon: <PiStackDuotone className="h-full w-full" />,
    href: "/tech-stack",
  },
  {
    title: "Setup",
    icon: <PiMouseSimpleDuotone className="h-full w-full" />,
    href: "/setup",
  },
  {
    title: "Resources",
    icon: <PiBookmarksSimpleDuotone className="h-full w-full" />,
    href: "/resources",
  },
  {
    title: "About",
    icon: <PiUserDuotone className="h-full w-full" />,
    href: "/about",
  },
  {
    title: "Contact",
    icon: <PiEnvelopeSimpleDuotone className="h-full w-full" />,
    // icon: <PiPhoneDuotone className="h-full w-full" />,
    href: "/contact",
  },
];
