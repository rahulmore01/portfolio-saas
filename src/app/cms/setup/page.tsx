"use client";

import React from "react";
import { useGetAllApps } from "@/hooks/useGetAllApps";
import { useGetAllDeskItems } from "@/hooks/useGetAllDeskItems";
import Link from "next/link";
import Image from "next/image";

export default function SetupPage() {
  const { data: deskItemsData } = useGetAllDeskItems();
  const { data: appsData } = useGetAllApps();

  if (!deskItemsData || !appsData) {
    return <div>Loading...</div>;
  }

  return (
    <section className="flex w-full flex-col">
      <div>
        <h2 className="mb-4 text-2xl font-bold">Desk Items</h2>
        <div className="vs:grid-cols-2 my-8 grid w-full grid-cols-2 gap-4 gap-x-4 sm:gap-x-12 md:grid-cols-3 lg:grid-cols-4">
          {deskItemsData.map((item) => (
            <Link
              href={`/cms/setup/desk-item/${item.id}`}
              key={item.id}
              className="vs:w-full flex flex-col items-center justify-start rounded-lg border border-border px-4 py-2 transition-all duration-500 ease-in-out hover:bg-muted dark:bg-card"
            >
              <div className="my-2 grid h-24 w-40 place-content-center">
                <Image
                  height={600}
                  width={800}
                  src={item.accessoryImg}
                  alt={item.accessoryName}
                  className="h-24 w-40 rounded-sm object-contain pb-1"
                />
              </div>
              <h3 className="text-sm font-normal text-primary-foreground">
                {item.accessoryName}
              </h3>
            </Link>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-2xl font-bold">Apps</h2>
        <div className="vs:grid-cols-2 my-8 grid w-full grid-cols-2 gap-4 gap-x-4 sm:gap-x-12 md:grid-cols-3 lg:grid-cols-4">
          {appsData.map((app) => (
            <Link
              href={`/cms/setup/apps/${app.id}`}
              key={app.id}
              className="vs:w-full flex items-center justify-start gap-3 rounded-lg border border-border px-4 py-2 transition-all duration-500 ease-in-out hover:bg-muted dark:bg-card"
            >
              <div className="grid h-10 w-10 place-items-center">
                <Image
                  height={100}
                  width={100}
                  src={app.appImg}
                  alt={app.appName}
                  className="h-10 w-10 rounded-sm object-contain"
                />
              </div>
              <div className="vs:block hidden flex-col gap-[2px] capitalize">
                <h3 className="text-sm font-normal text-primary">
                  {app.appName}
                </h3>
                <p className="text-xs text-primary-foreground">{app.appDesc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
