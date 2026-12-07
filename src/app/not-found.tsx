import Link from "next/link";
export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
      <p className="text-xl mb-8">Page not found</p>
      <Link href="/" className="btn btn-primary">Back to Home</Link>
    </div>
  );
}