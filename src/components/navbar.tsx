import Link from "next/link";
import { ShoppingBag, Plus } from "lucide-react";
import { Suspense } from "react";
import { NavLink } from "@/components/nav-link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/listings", label: "Browse" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 shadow-sm backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center gap-5 px-4" aria-label="Main navigation">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight" aria-label="CampusMart home">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <ShoppingBag className="size-5" aria-hidden="true" />
          </span>
          CampusMart
        </Link>
        <ul className="flex items-center gap-1 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <Suspense fallback={<Link href={link.href} className="rounded-lg px-3 py-2 font-medium text-muted-foreground">{link.label}</Link>}>
                <NavLink href={link.href}>{link.label}</NavLink>
              </Suspense>
            </li>
          ))}
        </ul>
        <Link href="/sell" className={cn(buttonVariants({ size: "default" }), "ml-auto h-10 px-4")}>
          <Plus className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Sell an item</span>
          <span className="sm:hidden">Sell</span>
        </Link>
      </nav>
    </header>
  );
}