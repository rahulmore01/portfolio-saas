import Navbar from "./(portfolio)/_components/navbar";
import { FloatingDockWrapper } from "./(portfolio)/_components/ui/floating-doc-wrapper";
import Profile from "./(portfolio)/profile/page";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { adminProfile } from "@/utils/queries/public/admin-profile";
import { DarkModeSwitch } from "@/components/ui/dark-mode-switch";

export default async function Home() {
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ["get-admin-profile"],
    queryFn: () => adminProfile(),
  });

  return (
    <main className="mx-auto flex h-auto w-full max-w-5xl flex-col py-12">
      <HydrationBoundary state={dehydrate(queryClient)}>
        <Navbar />
        {/* <Profile /> */}
        <FloatingDockWrapper />
        <div className="fixed bottom-4 right-4">
          <DarkModeSwitch />
        </div>
      </HydrationBoundary>
    </main>
  );
}
