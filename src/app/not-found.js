import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[100dvh] place-items-center px-6 text-center">
      <div>
        <p className="font-display text-8xl font-semibold text-gradient">404</p>
        <h1 className="mt-4 font-display text-2xl font-semibold">This page doesn&apos;t exist</h1>
        <p className="mt-2 text-muted">The link may be broken, or the page has moved.</p>
        <Link href="/" className="btn-primary mt-8">
          Back to home
        </Link>
      </div>
    </main>
  );
}
