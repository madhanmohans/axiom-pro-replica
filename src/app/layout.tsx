import type { Metadata } from "next";
import "./globals.css";
import { TooltipProvider } from "@/components/ui";
import { Header, Footer } from "@/components/layout";

export const metadata: Metadata = {
  title: "Axiom Pro - Token Discovery",
  description: "Discover and trade tokens on Solana with real-time data",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen flex flex-col bg-bg-body">
        <TooltipProvider delayDuration={200}>
          <Header />
          <main className="flex-1 flex flex-col overflow-hidden">
            {children}
          </main>
          <Footer />
        </TooltipProvider>
      </body>
    </html>
  );
}
