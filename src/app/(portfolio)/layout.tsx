import "@/app/styles/globals.css";
import { FloatingDock } from "@/components/aceternity/floating-doc";
import { FloatingDockItemsList } from "./_components/floating-dock-items-list";
import Footer from "./_components/footer";
// import Navbar from "./_components/navbar";
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="relative mb-10 flex h-screen w-full max-w-[1400px] flex-col font-mukta">
      {/* <Navbar /> */}
      <section className="h-full w-full overflow-y-auto px-8">
        {children}
      </section>
      <Footer />

      <div className="fixed bottom-4 left-1/2 z-50 flex w-full max-w-[90vw] -translate-x-1/2 items-center justify-end sm:max-w-lg md:justify-center">
        <FloatingDock items={FloatingDockItemsList} />
      </div>
    </main>
  );
}
