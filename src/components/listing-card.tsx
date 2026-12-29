import Link from "next/link";
import { MapPin, PackageOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CONDITION_LABELS, formatPrice } from "@/lib/utils";
import type { Listing } from "@/lib/mock-data";

export type ListingCardData = Pick<Listing, "id" | "title" | "price" | "condition" |
  "imageUrl" | "featured" | "category" | "sellerName" | "campus">;

export function ListingCard({ listing }: { listing: ListingCardData }) {
  return (
    <Card className="group overflow-hidden transition hover:shadow-md">
      <Link href={`/listings/${listing.id}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <div className="relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-100 text-emerald-800" aria-hidden="true">
          {listing.imageUrl ? <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${listing.imageUrl}")` }} /> : <PackageOpen className="size-12 stroke-1" />}
          {listing.featured && <Badge className="absolute left-3 top-3 bg-amber-300 text-amber-950">Featured</Badge>}
        </div>
        <div className="space-y-3 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-2 min-h-10 font-semibold leading-5">{listing.title}</h3>
            <Badge variant="secondary">{CONDITION_LABELS[listing.condition]}</Badge>
          </div>
          <p className="text-xl font-bold text-primary">{formatPrice(listing.price)}</p>
          <div className="flex items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
            <span className="truncate">{listing.sellerName}</span>
            <span className="flex shrink-0 items-center gap-1"><MapPin className="size-3" aria-hidden="true" />{listing.campus}</span>
          </div>
        </div>
      </Link>
    </Card>
  );
}

export function ListingGrid({ listings }: { listings: ListingCardData[] }) {
  if (listings.length === 0) return <p className="py-12 text-center text-mutedforeground">No listings found.</p>;
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {listings.map((l) => (
        <ListingCard key={l.id} listing={l} />
      ))}
    </div>
  );
}