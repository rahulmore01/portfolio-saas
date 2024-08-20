import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import "@/app/styles/globals.css";
import "@/app/styles/fonts.css";
import { Toaster } from "@/components/ui/toaster";
import Provider from "@/utils/provider";

export const metadata: Metadata = {
  title: "Rahul More",
  description: "It is a full-stack developer portfolio",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>
          <section className="overflow-y-auto w-full">
            <Provider>{children}</Provider>
            <Toaster />
          </section>
        </body>
      </html>
    </ClerkProvider>
  );
}
