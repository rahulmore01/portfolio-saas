import Sidebar from "./_components/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full flex  justify-center text-black">
      <main className="flex w-full h-screen max-w-[1400px]">
        <Sidebar />
        <section className="overflow-y-auto px-8 w-full">{children}</section>
      </main>
    </div>
  );
}
