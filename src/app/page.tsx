import { FloatingDockWrapper } from "./(portfolio)/_components/ui/floating-doc-wrapper";
import Profile from "./(portfolio)/profile/page";

export default function Home() {
  return (
    <main className="mx-auto flex h-auto w-full max-w-5xl flex-col py-12">
      <Profile />
      <FloatingDockWrapper />
    </main>
  );
}
