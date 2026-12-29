import Link from "next/link";
import { ArrowRight, SearchX } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center space-y-4 py-20 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <SearchX className="size-7" aria-hidden="true" />
      </span>
      <p className="text-sm font-bold uppercase tracking-widest text-primary">404 · Not found</p>
      <h1 className="text-3xl font-bold tracking-tight">This item has wandered off.</h1>
      <p className="text-muted-foreground">We couldn&apos;t find that page or listing. Try browsing what&apos;s available on campus.</p>
      <Link href="/listings" className={cn(buttonVariants({ size: "lg" }), "mt-2 h-11")}>
        Browse listings <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}