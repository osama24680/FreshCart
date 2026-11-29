"use client";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpDown } from "lucide-react";
import { filtersToHref, sortOptions, type IProductFilters } from "./filters";

interface IProps {
  filters: IProductFilters;
  basePath?: string; // which page the sort changes: "/products" or "/"
}

const SortSelect = ({ filters, basePath = "/products" }: IProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function changeSort(sort: string) {
    const href = filtersToHref(
      { ...filters, sort: sort || undefined, page: 1 },
      basePath,
    );
    startTransition(() => router.push(href, { scroll: false }));
  }

  return (
    <label className="flex items-center gap-2 text-sm text-gray-500">
      <ArrowUpDown className="size-4" aria-hidden="true" />
      <span className="hidden sm:inline">Sort by:</span>
      <select
        value={filters.sort ?? ""}
        disabled={isPending}
        onChange={(e) => changeSort(e.target.value)}
        className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm font-medium text-gray-800 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 disabled:opacity-60"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
};

export default SortSelect;
