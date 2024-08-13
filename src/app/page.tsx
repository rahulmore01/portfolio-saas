import Sidebar from "./(portfolio)/_components/sidebar";
import Profile from "./(portfolio)/profile/page";

export default function Home() {
  return (
    <div className="w-full flex  justify-center text-black">
      <main className="flex w-full h-screen max-w-[1400px]">
        {/* Include shared UI here e.g. a header or sidebar */}
        <Sidebar />
        <section className="overflow-y-auto px-8 w-full">
          <Profile />;
        </section>
      </main>
    </div>
  );
}
