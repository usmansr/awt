"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 py-20 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-primary">A little hiccup</p>
      <h2 className="text-3xl font-bold tracking-tight">That didn&apos;t go as planned.</h2>
      <p className="text-muted-foreground">Please try again. Your place in the marketplace will be right here.</p>
      <Button size="lg" onClick={retry}>Try again</Button>
    </div>
  );
}