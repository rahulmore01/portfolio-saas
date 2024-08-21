import React from "react";
import Link from "next/link";
import { Twitter, X } from "lucide-react";

const navLinks = [
  {
    linkName: "Profile",
    path: "/cms/admin-profile",
  },

  {
    linkName: "Projects",
    path: "/cms/projects",
  },
  {
    linkName: "blogs",
    path: "/cms/blogs",
  },
  {
    linkName: "shop",
    path: "/shop",
  },
  {
    linkName: "tech stack",
    path: "/cms/tech-stack",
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

const CMSSidebar = () => {
  return (
    <aside className="sticky top-0 flex h-screen flex-shrink-0 flex-col items-start justify-between border-r py-6">
      <nav className="relative my-8 flex h-full w-full flex-col items-start justify-start gap-8 px-4 text-[14px] capitalize">
        <div className="flex flex-col items-start justify-center">
          <div>Img</div>
          <div>
            <h4>Rahul More</h4>
            <h5>Frontend Dev</h5>
          </div>
        </div>

        <div>
          <NavLinks />
        </div>
      </nav>
    </aside>
  );
};

export default CMSSidebar;

export function NavLinks() {
  return (
    <div className="flex flex-col">
      {navLinks.map((navItem, index) => (
        <Link
          key={index}
          href={navItem.path}
          className="rounded-md px-4 py-2 hover:bg-gray-200"
        >
          {navItem.linkName}
        </Link>
      ))}
    </div>
  );
}
