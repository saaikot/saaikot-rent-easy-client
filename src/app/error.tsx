// src/app/error.tsx
"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h2 className="text-4xl font-bold text-slate-900 mb-4">Oops! Something went wrong</h2>
      <p className="text-slate-600 mb-8">We encountered an unexpected error. Please try again.</p>
      <Button onClick={() => reset()}>Try Again</Button>
    </div>
  );
}