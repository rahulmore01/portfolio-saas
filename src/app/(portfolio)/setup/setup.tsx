"use client";

import React from "react";
import { useGetAllApps } from "@/hooks/useGetAllApps";
import { useGetAllDeskItems } from "@/hooks/useGetAllDeskItems";
import { SectionHeading } from "@/components/common/section-head";
import { SpacedSaperator } from "../_components/ui/saperator";
import Image from "next/image";
import { motion } from "framer-motion";
import { AppSkeleton, DeskItemSkeleton } from "./_components/loading";

export default function Setup() {
  const { data: deskItemsData, isLoading: isLoadingDeskItems } =
    useGetAllDeskItems();
  const { data: appsData, isLoading: isLoadingApps } = useGetAllApps();

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="flex w-full flex-col">
      <SectionHeading
        title="My Desk Setup & Apps"
        description="Explore the carefully curated desk items and apps that enhance my productivity. Each item and application is selected for its functionality and design, contributing to an efficient and inspiring workspace."
      />

      <div className="flex flex-col">
        <div>
          <h3 className="mb-4 flex justify-items-center text-md font-semibold capitalize leading-5">
            Desk Items
          </h3>
          <motion.div
            className="my-8 grid w-full grid-cols-1 gap-4 gap-x-4 vs:grid-cols-2 sm:gap-x-12 md:grid-cols-3 lg:grid-cols-4"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.5, staggerChildren: 0.2 }}
          >
            {isLoadingDeskItems
              ? Array(8)
                  .fill(0)
                  .map((_, index) => <DeskItemSkeleton key={index} />)
              : deskItemsData?.map((item) => (
                  <motion.div
                    className="flex flex-col items-center justify-start rounded-lg border border-border px-4 py-2 dark:bg-card vs:w-full"
                    key={item.id}
                    variants={fadeIn}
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
                    <div className="hidden capitalize vs:block">
                      <h3 className="text-sm font-normal text-primary-foreground">
                        {item.accessoryName}
                      </h3>
                    </div>
                  </motion.div>
                ))}
          </motion.div>
          <SpacedSaperator />
        </div>

        <div>
          <h3 className="mb-4 flex justify-items-center text-md font-semibold capitalize leading-5">
            Apps
          </h3>
          <motion.div
            className="my-8 grid w-full grid-cols-4 gap-4 vs:grid-cols-2 sm:gap-x-12 md:grid-cols-3 lg:grid-cols-4"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.5, staggerChildren: 0.2 }}
          >
            {isLoadingApps
              ? Array(8)
                  .fill(0)
                  .map((_, index) => <AppSkeleton key={index} />)
              : appsData?.map((app) => (
                  <motion.div
                    className="flex items-center justify-start gap-3 rounded-lg border border-border px-4 py-2 dark:bg-card vs:w-full"
                    key={app.id}
                    variants={fadeIn}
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
                    <div className="hidden flex-col gap-[2px] capitalize vs:block">
                      <h3 className="text-sm font-normal text-primary">
                        {app.appName}
                      </h3>
                      <h3 className="text-vsm font-thin text-primary-foreground">
                        {app.appDesc}
                      </h3>
                    </div>
                  </motion.div>
                ))}
          </motion.div>
          <SpacedSaperator />
        </div>
      </div>
    </section>
  );
}
