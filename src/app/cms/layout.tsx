import { Protect } from "@clerk/nextjs";
import { checkRole } from "@/utils/auth/roles";
import CMSSidebar from "./_components/cms-sidebar";

export default function CMSLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Protect
        condition={() => checkRole("admin")} // Check if user has the "org:admin" role
        fallback={
          <p className="w-screen mx-auto mt-20">
            Only an Admin can access this page.
          </p>
        }
      >
        <div className="w-full h-screen  flex  justify-center text-black">
          <main className="flex w-full h-full max-w-[1400px]">
            <CMSSidebar />
            <section className="overflow-y-auto px-8 w-full">
              {children}
            </section>
          </main>
        </div>
      </Protect>
    </>
  );
}
