import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/navbar";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "CampusMart – Buy & sell on campus", template: "%s | CampusMart" },
  description: "A friendly student marketplace for textbooks, electronics, furniture and everyday campus finds.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="flex min-h-screen flex-col font-sans">
        <a href="#main" className="sr-only z-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:rounded-lg focus:bg-background focus:px-4 focus:py-3 focus:font-semibold focus:shadow-lg">
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:py-10">
          {children}
        </main>
        <footer className="mt-10 border-t border-border bg-card/70 px-4 py-6 text-center text-sm text-muted-foreground">
          © 2026 CampusMart <span aria-hidden="true">·</span> A marketplace for campus life
        </footer>
      </body>
    </html>
  );
}