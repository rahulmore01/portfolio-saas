import { FloatingDockWrapper } from "./(portfolio)/_components/floating-doc-wrapper";
import Profile from "./(portfolio)/profile/page";

export default function Home() {
  return (
    <main className="flex h-screen w-screen max-w-[1400px] flex-col px-8">
      <Profile />
      <FloatingDockWrapper />
    </main>
  );
}
