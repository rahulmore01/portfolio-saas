import Navbar from "./(portfolio)/_components/navbar";
import Profile from "./(portfolio)/profile/page";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { adminProfile } from "@/utils/queries/public/admin-profile";
import { allProjects } from "@/utils/queries/public/get-all-projects";
import { FloatingDock } from "@/components/aceternity/floating-doc";
import { FloatingDockItemsList } from "./(portfolio)/_components/floating-dock-items-list";
import { allTechStacks } from "@/utils/queries/public/get-all-tech-stacks";
import { allBlogs } from "@/utils/queries/public/get-all-blogs";
import { allRecommendation } from "@/utils/queries/public/get-all-recom";
import Footer from "./(portfolio)/_components/footer";

export default async function Home() {
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ["get-admin-profile"],
    queryFn: () => adminProfile(),
  });
  await queryClient.prefetchQuery({
    queryKey: ["get-all-projects"],
    queryFn: () => allProjects(),
  });
  await queryClient.prefetchQuery({
    queryKey: ["get-all-blogs"],
    queryFn: () => allBlogs(),
  });
  await queryClient.prefetchQuery({
    queryKey: ["get-all-techstacks"],
    queryFn: () => allTechStacks(),
  });
  await queryClient.prefetchQuery({
    queryKey: ["get-recommendation"],
    queryFn: () => allRecommendation(),
  });

  return (
    // <main className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col space-y-10 py-4 sm:py-8 ">
    <main className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col space-y-10 py-4 sm:py-8">
      <HydrationBoundary state={dehydrate(queryClient)}>
        <Navbar />
        <Profile />

        <Footer />
      </HydrationBoundary>
      <div className="fixed bottom-4 left-1/2 z-50 flex w-full max-w-[90vw] -translate-x-1/2 items-center justify-end sm:max-w-lg md:justify-center">
        {/* <div className="fixed bottom-4 left-1/2 z-50 w-full max-w-[90vw] -translate-x-1/2 sm:max-w-lg"> */}
        <FloatingDock items={FloatingDockItemsList} />
      </div>
    </main>
  );
}
