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
import { sidebarLinks } from "./(portfolio)/_components/sidebar-links";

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

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col space-y-10 px-4 py-4 sm:py-8">
      <HydrationBoundary state={dehydrate(queryClient)}>
        <Navbar />
        <Profile />
      </HydrationBoundary>
      <div className="fixed bottom-4 left-1/2 z-50 w-full max-w-[90vw] -translate-x-1/2 sm:max-w-lg">
        <FloatingDock items={sidebarLinks} />
      </div>
    </main>
  );
}
