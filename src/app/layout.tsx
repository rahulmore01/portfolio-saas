import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import "@/app/styles/globals.css";
import "@/app/styles/fonts.css";
import { Toaster } from "@/components/ui/toaster";
import Provider from "@/utils/provider";
import { ThemeProvider } from "@/components/ui/theme-provider";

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
        <body className="bg-background">
          <section className="vs:px-6 w-full px-4 font-mukta sm:px-10 md:px-16 lg:px-10">
            <Provider>
              <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
              >
                {children}
              </ThemeProvider>
            </Provider>
            <Toaster />
          </section>
        </body>
      </html>
    </ClerkProvider>
  );
}
