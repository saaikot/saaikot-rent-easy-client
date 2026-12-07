"use client";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-error mb-4">Oops! Something went wrong</h1>
      <button onClick={() => reset()} className="btn btn-primary">Try Again</button>
    </div>
  );
}