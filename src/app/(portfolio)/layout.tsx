import Sidebar from "./_components/sidebar";

export default function DashboardLayout({
  children, // will be a page or nested layout
}: {
  children: React.ReactNode;
}) {
  return (
    // change this text- later
    // <section className="overflow-y-auto px-8 w-full">{children}</section>
    <div className="w-full flex  justify-center text-black">
      <main className="flex w-full h-screen max-w-[1400px]">
        <Sidebar />
        <section className="overflow-y-auto px-8 w-full">{children}</section>
      </main>
    </div>
  );
}
