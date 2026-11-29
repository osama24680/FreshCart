import Link from "next/link";
import { LayoutGrid, List } from "lucide-react";
import { cn } from "@/lib/utils";
import { filtersToHref, type IProductFilters } from "./filters";

// Figma: two square buttons, the active one green. Plain links: the view lives in the URL
const ViewToggle = ({ filters }: { filters: IProductFilters }) => {
  const options = [
    { view: undefined, label: "Grid view", Icon: LayoutGrid },
    { view: "list" as const, label: "List view", Icon: List },
  ];

  return (
    <div
      className="flex gap-1 rounded-xl bg-gray-100 p-1"
      role="group"
      aria-label="View"
    >
      {options.map(({ view, label, Icon }) => {
        const active = filters.view === view;
        return (
          <Link
            key={label}
            href={filtersToHref({ ...filters, view })}
            scroll={false}
            aria-label={label}
            aria-current={active ? "true" : undefined}
            title={label}
            className={cn(
              "flex size-8 items-center justify-center rounded-lg transition-all duration-300",
              active
                ? "bg-primary-600 text-white shadow-md shadow-primary-600/30"
                : "text-gray-500 hover:bg-white hover:text-primary-600",
            )}
          >
            <Icon
              className={cn(
                "size-4 transition-transform duration-300",
                active && "motion-safe:scale-110",
              )}
              aria-hidden="true"
            />
          </Link>
        );
      })}
    </div>
  );
};

export default ViewToggle;
