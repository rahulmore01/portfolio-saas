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
        <h2 className="text-2xl font-bold mb-4">Desk Items</h2>
        <ul className="space-y-4">
          {deskItemsData.map((item) => (
            <li key={item.id} className="border p-4 rounded-md shadow">
              <img
                src={item.accessoryImg}
                alt={item.accessoryName}
                className="w-full  mb-2 rounded-md h-20"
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
        <h2 className="text-2xl font-bold mb-4">Apps</h2>
        <ul className="space-y-4">
          {appsData.map((app) => (
            <li key={app.id} className="border p-4 rounded-md shadow">
              <img
                src={app.appImg}
                alt={app.appName}
                className="w-full mb-2 rounded-md h-20"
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
