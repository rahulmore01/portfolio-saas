import "@/app/styles/globals.css";
import { FloatingDock } from "@/components/aceternity/floating-doc";
import { FloatingDockItemsList } from "./_components/floating-dock-items-list";
import LayoutFooter from "./_components/layout/layout-footer";
import Navbar from "./_components/layout/navbar";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { adminProfile } from "@/utils/queries/public/admin-profile";
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ["get-admin-profile"],
    queryFn: () => adminProfile(),
  });
  return (
    <main className="relative mx-auto flex h-auto w-full max-w-5xl flex-col overflow-y-auto bg-background font-mukta">
      <HydrationBoundary state={dehydrate(queryClient)}>
        <Navbar />
      </HydrationBoundary>

      <section className="h-full w-full overflow-y-auto py-4 sm:py-6">
        {children}
      </section>
      <LayoutFooter />

      <div className="fixed bottom-4 left-1/2 z-50 flex w-full max-w-[90vw] -translate-x-1/2 items-center justify-end sm:max-w-lg md:justify-center">
        <FloatingDock items={FloatingDockItemsList} />
      </div>
    </main>
  );
}
