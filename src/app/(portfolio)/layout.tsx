import "@/app/styles/globals.css";
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex h-screen w-full max-w-[1400px] flex-col">
      <section className="w-full overflow-y-auto px-8">{children}</section>
    </main>
  );
}
