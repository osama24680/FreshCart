import type { Metadata } from "next";
import Link from "next/link";
import { GitCompareArrows } from "lucide-react";
import CompareTable from "./CompareTable";

export const metadata: Metadata = {
  title: "Compare Products | FreshCart",
  description: "Compare products side by side: price, rating, stock and more",
};

// The list lives in the browser (localStorage), so the table is a client component
export default function ComparePage() {
  return (
    <main className="min-h-screen bg-gray-50/60">
      <section className="relative overflow-hidden bg-linear-to-br from-primary-600 via-primary-500 to-primary-400 text-white">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[10%] size-72 rounded-full bg-white/10 blur-3xl"
        />
        <div className="relative container mx-auto px-4 py-10 sm:py-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-sm text-white/70"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span className="text-white/40" aria-hidden="true">
              /
            </span>
            <span className="font-medium text-white" aria-current="page">
              Compare
            </span>
          </nav>
          <div className="flex items-center gap-5">
            <span className="group flex size-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 shadow-lg ring-1 ring-white/30 backdrop-blur-sm">
              <GitCompareArrows
                className="size-7 transition-transform duration-500 motion-safe:group-hover:rotate-180"
                aria-hidden="true"
              />
            </span>
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">
                Compare Products
              </h1>
              <p className="mt-1 text-white/80">
                Side by side, the best value wears the crown 👑
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8">
        <CompareTable />
      </section>
    </main>
  );
}
