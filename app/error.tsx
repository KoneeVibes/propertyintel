"use client";

import { Button } from "@/components/ui/Button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="grid min-h-[70vh] place-items-center px-5 text-center">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-h2 font-bold text-surface">Something went wrong</h1>
        <p className="max-w-md text-text">Please try again in a moment.</p>
        <Button onClick={reset}>Try again</Button>
      </div>
    </main>
  );
}