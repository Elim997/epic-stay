import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import NavBar from "@/components/layout/NavBar";
import { ThemeProvider } from "@/components/theme-provider";
import Container from "@/components/Container";
import "@uploadthing/react/styles.css";
import { Toaster } from "@/components/ui/toaster";
import LocationFilter from "@/components/LocationFilter";
import Footer from "@/components/layout/Footer";
import CookieNotice from "@/components/CookieNotice";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EpicStay",
  description: "Find and book hotel rooms with EpicStay.",
  icons: { icon: "/logo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={inter.className}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <a
              href="#content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:ring-2 focus:ring-ring"
            >
              Skip to main content
            </a>
            <Toaster />
            <div className="flex flex-col min-h-screen bg-secondary">
              <NavBar />
              <LocationFilter />
              <main id="content" className="flex-grow">
                <Container>{children}</Container>
              </main>
              <Footer />
            </div>
            <CookieNotice />
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
