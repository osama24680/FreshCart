"use client";
// Last line of defense: shown only if the ROOT LAYOUT itself crashes.
// It replaces the whole document, so it brings its own <html>, <body> and styles
// (globals.css is imported here so Tailwind classes still work).
import "./globals.css";
import { RefreshCw, ShoppingBasket } from "lucide-react";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  console.error(error);

  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#fafbfc] px-4 font-sans text-gray-700 antialiased">
        <title>Something went wrong | FreshCart</title>
        <main className="max-w-md text-center">
          <span className="mx-auto mb-6 flex size-24 items-center justify-center rounded-3xl bg-white shadow-xl shadow-gray-200/60 motion-safe:animate-float">
            <ShoppingBasket
              className="size-10 text-primary-500"
              aria-hidden="true"
            />
          </span>
          <h1 className="mb-3 text-3xl font-black text-gray-900">
            FreshCart is taking a break
          </h1>
          <p className="mb-8 text-gray-500">
            Something went wrong while loading the store. Please try again.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            className="group inline-flex items-center gap-2 rounded-2xl bg-primary-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-primary-600/25 transition-colors hover:bg-primary-700"
          >
            <RefreshCw
              className="size-5 transition-transform duration-500 motion-safe:group-hover:rotate-180"
              aria-hidden="true"
            />
            Try Again
          </button>
        </main>
      </body>
    </html>
  );
}
