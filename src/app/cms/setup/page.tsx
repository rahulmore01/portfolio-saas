"use client";

import { useGetAllApps } from "@/hooks/useGetAllApps";
import { useGetAllDeskItems } from "@/hooks/useGetAllDeskItems";
import React from "react";

export default function SetupPage() {
  const { data: deskItemsData } = useGetAllDeskItems();
  const { data: appsData } = useGetAllApps();

  if (!deskItemsData || !appsData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="mb-4 text-2xl font-bold">Desk Items</h2>
        <ul className="space-y-4">
          {deskItemsData.map((item) => (
            <li key={item.id} className="rounded-md border p-4 shadow">
              <img
                src={item.accessoryImg}
                alt={item.accessoryName}
                className="mb-2 h-20 w-full rounded-md"
              />
              <h3 className="text-xl font-semibold">{item.accessoryName}</h3>
              <p className="text-sm">
                Published: {item.isPublished ? "Yes" : "No"}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="mb-4 text-2xl font-bold">Apps</h2>
        <ul className="space-y-4">
          {appsData.map((app) => (
            <li key={app.id} className="rounded-md border p-4 shadow">
              <img
                src={app.appImg}
                alt={app.appName}
                className="mb-2 h-20 w-full rounded-md"
              />
              <h3 className="text-xl font-semibold">{app.appName}</h3>
              <p className="text-sm">{app.appDesc}</p>
              <p className="text-sm">
                Published: {app.isPublished ? "Yes" : "No"}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
