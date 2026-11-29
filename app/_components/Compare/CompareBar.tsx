"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, GitCompareArrows, Plus, X } from "lucide-react";
import { useCompare } from "./CompareContext";
import { MAX_COMPARE } from "./compareItem";

// Floats at the bottom once something is in the compare list (not on /compare itself)
const CompareBar = () => {
  const { items, remove, clear } = useCompare();
  const pathname = usePathname();
  if (!items.length || pathname === "/compare") return null;

  const emptySlots = MAX_COMPARE - items.length;

  return (
    <aside
      aria-label="Compare list"
      className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-2xl items-center gap-3 rounded-2xl border border-gray-100 bg-white/95 p-2.5 shadow-2xl shadow-gray-900/15 backdrop-blur-md motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 sm:bottom-5 sm:gap-4 sm:p-3"
    >
      <span className="hidden size-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 sm:flex">
        <GitCompareArrows className="size-5" aria-hidden="true" />
      </span>

      {/* Thumbnails + empty slots, so you see how many more fit */}
      <ul className="flex min-w-0 flex-1 gap-2">
        {items.map((item) => (
          <li
            key={item._id}
            className="group relative size-11 shrink-0 rounded-xl border border-gray-100 bg-white motion-safe:animate-in motion-safe:zoom-in-75 sm:size-12"
          >
            <Image
              src={item.imageCover}
              alt={item.title}
              fill
              sizes="48px"
              className="rounded-xl object-contain p-1"
            />
            <button
              type="button"
              onClick={() => remove(item._id)}
              aria-label={`Remove ${item.title} from compare`}
              className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-gray-800 text-white opacity-100 shadow transition-opacity hover:bg-red-500 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:focus-visible:opacity-100"
            >
              <X className="size-3" />
            </button>
          </li>
        ))}
        {Array.from({ length: emptySlots }, (_, i) => (
          <li
            key={i}
            aria-hidden="true"
            className="hidden size-12 shrink-0 items-center justify-center rounded-xl border-2 border-dashed border-gray-200 text-gray-300 sm:flex"
          >
            <Plus className="size-4" />
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={clear}
        className="hidden text-xs font-medium text-gray-500 transition-colors hover:text-red-500 sm:block"
      >
        Clear
      </button>

      {/* Comparing needs at least 2 */}
      {items.length < 2 ? (
        <span className="shrink-0 rounded-xl bg-gray-100 px-3 py-2.5 text-xs font-semibold text-gray-500 sm:px-4 sm:text-sm">
          Add 1 more
        </span>
      ) : (
        <Link
          href="/compare"
          className="group flex shrink-0 items-center gap-1.5 rounded-xl bg-primary-600 px-3 py-2.5 text-xs font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700 motion-safe:hover:-translate-y-0.5 sm:px-4 sm:text-sm"
        >
          Compare ({items.length})
          <ArrowRight
            className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      )}
    </aside>
  );
};

export default CompareBar;
