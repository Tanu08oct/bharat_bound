import Link from "next/link";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";

export default function StateNotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Header />
      <main className="mx-auto flex flex-1 max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
        <p className="text-xs font-semibold tracking-widest text-pine uppercase">
          404 — Region Unavailable
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-ink">
          This Himalayan region isn&apos;t published yet
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          The state page you requested may have been moved or is still being
          prepared by the Bharat Bound team.
        </p>
        <Link
          href="/"
          className="mt-6 rounded-full bg-pine px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-pine-dark"
        >
          Back to Homepage
        </Link>
      </main>
      <Footer />
    </div>
  );
}