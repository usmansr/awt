import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ListingGrid } from "@/components/listing-card";
import { listings } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { ArrowRight, BookOpenCheck, Handshake, MapPin } from "lucide-react";

export default function HomePage() {
  const featured = [...listings].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 4);

  return (
    <div className="space-y-14">
      <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 px-6 py-14 text-white shadow-xl sm:px-12 sm:py-20">
        <div className="absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-lime-300/10 blur-2xl" aria-hidden="true" />
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-100">
            <MapPin className="size-3.5" aria-hidden="true" /> Your campus, your marketplace
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">Good finds.<br />Better campus days.</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-emerald-100 sm:text-lg">
            Find the books, gear, and little essentials students actually need — sold by people just down the hall.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/listings" className={cn(buttonVariants({ size: "lg" }), "h-12 bg-lime-300 px-5 font-semibold text-emerald-950 hover:bg-lime-200")}>
              Browse listings <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/sell" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 border-white/30 bg-white/10 px-5 text-white hover:bg-white/20 hover:text-white")}>
              List an item
            </Link>
          </div>
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: BookOpenCheck, title: "Made for student life", text: "Textbooks, tech, furniture and the useful extras." },
          { icon: Handshake, title: "Buy from your community", text: "Meet up on campus and keep it simple." },
          { icon: MapPin, title: "Close to home", text: "Discover items from students around your campus." },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex gap-3 rounded-2xl border border-border bg-card p-5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="size-5" aria-hidden="true" /></span>
            <div><h2 className="font-semibold">{title}</h2><p className="mt-1 text-sm leading-5 text-muted-foreground">{text}</p></div>
          </div>
        ))}
      </section>
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Fresh around campus</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Featured finds</h2>
          </div>
          <Link href="/listings" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            See all <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ListingGrid listings={featured} />
      </section>
    </div>
  );
}