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
        <body>
          <section className="w-full overflow-y-auto">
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
