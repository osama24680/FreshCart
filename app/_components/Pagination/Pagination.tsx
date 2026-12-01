import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface IProps {
  currentPage: number;
  numberOfPages: number;
  getHref: (page: number) => string;
}

const getPageItems = (current: number, total: number): (number | "…")[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const items: (number | "…")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) items.push("…");
  for (let page = start; page <= end; page++) items.push(page);
  if (end < total - 1) items.push("…");
  items.push(total);
  return items;
};

const buttonClass =
  "flex size-10 items-center justify-center rounded-lg border text-sm font-medium transition-all duration-200";
const idleClass =
  "border-gray-200 bg-white text-gray-700 hover:-translate-y-0.5 hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700";
const disabledClass = "cursor-not-allowed border-gray-100 text-gray-300";

const Pagination = ({ currentPage, numberOfPages, getHref }: IProps) => {
  if (numberOfPages <= 1) return null;

  const isFirst = currentPage <= 1;
  const isLast = currentPage >= numberOfPages;

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      {isFirst ? (
        <span aria-hidden="true" className={cn(buttonClass, disabledClass)}>
          <ChevronLeft className="size-4" />
        </span>
      ) : (
        <Link
          href={getHref(currentPage - 1)}
          aria-label="Previous page"
          className={cn(buttonClass, idleClass, "group")}
        >
          <ChevronLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
        </Link>
      )}

      {getPageItems(currentPage, numberOfPages).map((item, i) =>
        item === "…" ? (
          <span
            key={`gap-${i}`}
            aria-hidden="true"
            className="flex size-10 items-end justify-center pb-2 text-gray-500"
          >
            …
          </span>
        ) : item === currentPage ? (
          <span
            key={item}
            aria-current="page"
            className={cn(
              buttonClass,
              "border-primary-600 bg-primary-600 text-white shadow-lg shadow-primary-600/30",
            )}
          >
            {item}
          </span>
        ) : (
          <Link
            key={item}
            href={getHref(item)}
            aria-label={`Page ${item}`}
            className={cn(buttonClass, idleClass)}
          >
            {item}
          </Link>
        ),
      )}

      {isLast ? (
        <span aria-hidden="true" className={cn(buttonClass, disabledClass)}>
          <ChevronRight className="size-4" />
        </span>
      ) : (
        <Link
          href={getHref(currentPage + 1)}
          aria-label="Next page"
          className={cn(buttonClass, idleClass, "group")}
        >
          <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </nav>
  );
};

export default Pagination;
