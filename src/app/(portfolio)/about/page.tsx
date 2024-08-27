import React from "react";
import About from "./about";
import { adminProfile } from "@/utils/queries/public/admin-profile";
import { allCarriers } from "@/utils/queries/public/get-all-carriers";
import { allEducation } from "@/utils/queries/public/get-all-educations";
import { allQualities } from "@/utils/queries/public/get-all-qualities";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";

export default async function page() {
  const queryClient = new QueryClient();
  // fetch data = queries, mutate data = aciton
  await queryClient.prefetchQuery({
    queryKey: ["get-admin-profile"],
    queryFn: () => adminProfile(),
  });
  await queryClient.prefetchQuery({
    queryKey: ["get-all-carriers"],
    queryFn: () => allCarriers(),
  });
  await queryClient.prefetchQuery({
    queryKey: ["get-all-education"],
    queryFn: () => allEducation(),
  });
  await queryClient.prefetchQuery({
    queryKey: ["get-all-qualities"],
    queryFn: () => allQualities(),
  });
  return (
    <div>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <About />
      </HydrationBoundary>
    </div>
  );
}
