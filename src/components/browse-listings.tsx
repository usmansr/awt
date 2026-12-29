"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ListingGrid } from "@/components/listing-card";
import { Input } from "@/components/ui/input";
import { categories, listings } from "@/lib/mock-data";

export function BrowseListings() {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("all");
  const [condition, setCondition] = useState("all");

  const filteredListings = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return listings.filter((listing) => {
      const matchesQuery = !normalizedQuery || [
        listing.title,
        listing.description,
        listing.category.name,
        listing.sellerName,
        listing.campus,
      ].some((value) => value.toLowerCase().includes(normalizedQuery));
      return matchesQuery &&
        (categoryId === "all" || listing.category.id === categoryId) &&
        (condition === "all" || listing.condition === condition);
    });
  }, [categoryId, condition, query]);

  return (
    <div className="space-y-7">
      <div className="grid gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm md:grid-cols-[minmax(0,1fr)_200px_180px]">
        <label className="relative block">
          <span className="sr-only">Search listings</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search books, calculators, furniture..." className="h-11 pl-10" />
        </label>
        <label className="space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Category</span>
          <select value={categoryId} onChange={(event) => setCategoryId(event.target.value)} className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <option value="all">All categories</option>
            {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select>
        </label>
        <label className="space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Condition</span>
          <select value={condition} onChange={(event) => setCondition(event.target.value)} className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <option value="all">Any condition</option>
            <option value="NEW">New</option>
            <option value="LIKE_NEW">Like new</option>
            <option value="GOOD">Good</option>
            <option value="FAIR">Fair</option>
          </select>
        </label>
      </div>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        Showing <span className="font-semibold text-foreground">{filteredListings.length}</span> {filteredListings.length === 1 ? "item" : "items"}
      </p>
      <ListingGrid listings={filteredListings} />
    </div>
  );
}
