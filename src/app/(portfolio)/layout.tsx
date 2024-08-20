import { DarkModeSwitch } from "@/components/ui/dark-mode-switch";
import { FloatingDockWrapper } from "./_components/floating-doc-wrapper";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex h-screen w-full max-w-[1400px] flex-col">
      <FloatingDockWrapper />
      <DarkModeSwitch />
      <section className="w-full overflow-y-auto px-8">{children}</section>
    </main>
  );
}
