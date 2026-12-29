import type { Metadata } from "next";
import { BrowseListings } from "@/components/browse-listings";

export const metadata: Metadata = {
  title: "Browse listings",
  description: "Find affordable books, electronics, furniture and more from students on campus.",
};

export default function ListingsPage() {
  return (
    <div className="space-y-8">
      <header className="max-w-2xl space-y-3">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">Student-to-student finds</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Browse the marketplace</h1>
        <p className="text-lg text-muted-foreground">Good stuff, fair prices, and a campus pickup away.</p>
      </header>
      <BrowseListings />
    </div>
  );
}
