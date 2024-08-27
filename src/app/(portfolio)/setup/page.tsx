import React from "react";
import Setup from "./setup";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { allDeskItems } from "@/utils/queries/public/get-all-desk-items";
import { allApps } from "@/utils/queries/public/get-all-apps";
export default async function SetupPage() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["get-desk-items"],
    queryFn: () => allDeskItems(),
  });
  await queryClient.prefetchQuery({
    queryKey: ["get-apps"],
    queryFn: () => allApps(),
  });

  return (
    <>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <Setup />
      </HydrationBoundary>
    </>
  );
}
