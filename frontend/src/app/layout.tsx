import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuoteDrawer } from "@/components/QuoteDrawer";
import { SiteSurveyModal } from "@/components/SiteSurveyModal";
import { FloatingActions } from "@/components/FloatingActions";
import { MotionProvider, PageTransition } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Triangle Techno Ventures Ltd. | Fire Safety Equipment & Engineering Solutions",
  description:
    "B2B supplier of UL/FM listed Fire Pumps, Fire Suppression, Extinguishers, Detection & Alarm, Hydrants, Sprinklers, Passive Fire Protection & Turnkey Engineering Services in Bangladesh.",
  keywords: [
    "Fire Fighting Equipment Bangladesh",
    "Fire Pump UL FM",
    "FM-200 Fire Suppression",
    "BFSCD Fire Safety",
    "RSC Nirapon Fire Protection",
    "Triangle Techno Ventures Ltd",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-white dark:bg-brand-dark text-slate-900 dark:text-slate-100 transition-colors duration-200">
        <AppProvider>
          <MotionProvider>
            <Header />
            <main className="flex-1 flex flex-col overflow-x-clip">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <QuoteDrawer />
            <SiteSurveyModal />
            <FloatingActions />
          </MotionProvider>
        </AppProvider>
      </body>
    </html>
  );
}
