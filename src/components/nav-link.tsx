"use client";
 
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
 
export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
 
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn("rounded-lg px-3 py-2 font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", isActive && "bg-primary/10 font-semibold text-primary")}
    >
      {children}
    </Link>
  );
}