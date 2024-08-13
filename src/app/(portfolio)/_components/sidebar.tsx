import React from "react";
import Link from "next/link";
import { Twitter, X } from "lucide-react";

const navLinks = [
  {
    linkName: "Profile",
    path: "/profile",
  },

  {
    linkName: "Projects",
    path: "/projects",
  },
  {
    linkName: "blog",
    path: "/blogs",
  },
  {
    linkName: "shop",
    path: "/shop",
  },
  {
    linkName: "tech stack",
    path: "/tech-stack",
  },
  {
    linkName: "about",
    path: "/about",
  },
  {
    linkName: "contact",
    path: "/contact",
  },
  {
    linkName: "setup",
    path: "/setup",
  },
  {
    linkName: "resources",
    path: "/resources",
  },
  // implement later
  // {
  //   linkName: "anonomus",
  //   path: "/anonomus",
  // },
];

const Sidebar = () => {
  return (
    <aside
      className="h-screen flex-shrink-0 sticky top-0 
      flex flex-col justify-between items-start py-6 border-r"
    >
      <nav className="relative w-full h-full flex flex-col justify-between capitalize items-start gap-5 px-4 mt-8 text-[14px]">
        <div className="flex flex-col justify-center items-start">
          <div>Img</div>
          <div>
            <h4>Rahul More</h4>
            <h5>Frontend Dev</h5>
          </div>
          <div>Available for hire</div>
        </div>

        <div>
          <NavLinks />
        </div>

        <div>
          <div className="flex">
            <Twitter />
            <Twitter />
            <Twitter />
            <Twitter />
          </div>
          <div>spotify</div>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;

export function NavLinks() {
  return (
    <div className="flex flex-col">
      {navLinks.map((navItem, index) => (
        <Link
          key={index}
          href={navItem.path}
          className="py-2 px-4 hover:bg-gray-200 rounded-md"
        >
          {navItem.linkName}
        </Link>
      ))}
    </div>
  );
}
