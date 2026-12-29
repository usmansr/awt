import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MapPin, PackageOpen } from "lucide-react";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getListing } from "@/lib/mock-data";
import { CONDITION_LABELS, formatPrice } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/listings/[id]">): Promise<Metadata> {
  const { id } = await params;
  const listing = getListing(id);
  return {
    title: listing?.title ?? "Listing not found",
    description: listing?.description ?? "This listing is no longer available.",
  };
}

export default async function ListingPage({ params }: PageProps<"/listings/[id]">) {
  const { id } = await params;
  const listing = getListing(id);
  if (!listing) notFound();

  const contactHref = `mailto:${listing.sellerEmail}?subject=${encodeURIComponent(`CampusMart: ${listing.title}`)}`;

  return (
    <div className="space-y-6">
      <Link href="/listings" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" /> Back to listings
      </Link>
      <article className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-50 to-teal-100 text-emerald-800">
          {listing.imageUrl ? (
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${listing.imageUrl}")` }} aria-label={`${listing.title} photo`} role="img" />
          ) : (
            <PackageOpen className="size-20 stroke-1" aria-hidden="true" />
          )}
        </div>
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{listing.category.name}</Badge>
            <Badge className="bg-emerald-100 text-emerald-900">{CONDITION_LABELS[listing.condition]}</Badge>
            {listing.featured && <Badge className="bg-amber-300 text-amber-950">Featured</Badge>}
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{listing.title}</h1>
            <p className="text-3xl font-extrabold text-primary">{formatPrice(listing.price)}</p>
          </div>
          <p className="whitespace-pre-line leading-7 text-muted-foreground">{listing.description}</p>
          <Card className="gap-0 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Seller</p>
            <p className="mt-1 font-semibold">{listing.sellerName}</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-4" aria-hidden="true" /> {listing.campus}
            </p>
          </Card>
          <Button render={<a href={contactHref} />} size="lg" className="h-12 w-full sm:w-auto">
            Contact seller
          </Button>
          <p className="text-xs text-muted-foreground">Arrange a safe, public campus meetup before exchanging payment or goods.</p>
        </div>
      </article>
    </div>
  );
}
