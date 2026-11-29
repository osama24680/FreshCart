"use client"; // Error boundaries must be client components
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  House,
  LoaderCircle,
  RefreshCw,
  ShoppingBasket,
  WifiOff,
} from "lucide-react";

// Shown inside the layout (Navbar + Footer stay) when a page throws,
// e.g. the Route API is down. Instead of the red error screen.
export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const [retrying, setRetrying] = useState(false);

  useEffect(() => {
    console.error(error); // the details stay in the console, not on the page
  }, [error]);

  // Server errors carry a "digest": a short code that matches the server log
  const digest =
    error instanceof Error && "digest" in error
      ? String((error as Error & { digest?: string }).digest)
      : undefined;

  function handleRetry() {
    setRetrying(true);
    retry(); // re-fetches and re-renders the page; if it works, this screen goes away
    // If it fails again this component stays: let the button be pressed again
    setTimeout(() => setRetrying(false), 1500);
  }

  return (
    <main className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-[#fafbfc] px-4 py-16">
      <span
        aria-hidden="true"
        className="absolute top-0 right-0 size-96 rounded-full bg-linear-to-bl from-orange-100/50 to-transparent blur-3xl"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 size-80 rounded-full bg-linear-to-tr from-primary-100/40 to-transparent blur-3xl"
      />

      <div className="relative z-10 w-full max-w-lg text-center">
        {/* A basket with a little "no signal" badge, gently wobbling */}
        <div
          className="mx-auto mb-8 flex w-fit justify-center"
          aria-hidden="true"
        >
          <div className="relative">
            <span className="flex size-28 items-center justify-center rounded-3xl border border-gray-100 bg-white shadow-xl shadow-gray-200/60 motion-safe:animate-float">
              <ShoppingBasket className="size-12 text-primary-500" />
            </span>
            <span className="absolute -top-3 -right-3 flex size-11 items-center justify-center rounded-full bg-linear-to-br from-orange-400 to-rose-500 text-white shadow-lg ring-4 ring-white motion-safe:animate-pulse">
              <WifiOff className="size-5" />
            </span>
          </div>
        </div>

        <h1 className="mb-3 text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
          Something went wrong
        </h1>
        <p className="mx-auto mb-8 max-w-md text-gray-500">
          We couldn&apos;t load this page. Our store server may be busy, so give
          it another try in a moment.
        </p>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleRetry}
            disabled={retrying}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-primary-600/25 transition-all duration-300 hover:bg-primary-700 hover:shadow-xl disabled:opacity-70 motion-safe:hover:-translate-y-0.5 sm:w-auto"
          >
            {retrying ? (
              <LoaderCircle
                className="size-5 animate-spin"
                aria-hidden="true"
              />
            ) : (
              <RefreshCw
                className="size-5 transition-transform duration-500 motion-safe:group-hover:rotate-180"
                aria-hidden="true"
              />
            )}
            {retrying ? "Trying..." : "Try Again"}
          </button>
          <Link
            href="/"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-gray-200 bg-white px-7 py-3 font-bold text-gray-700 transition-colors hover:border-primary-200 hover:text-primary-700 sm:w-auto"
          >
            <House
              className="size-5 transition-transform motion-safe:group-hover:scale-110"
              aria-hidden="true"
            />
            Go Home
          </Link>
        </div>

        {digest && (
          <p className="mt-8 text-xs text-gray-400">
            Error code: <code className="font-mono">{digest}</code>
          </p>
        )}
      </div>
    </main>
  );
}
