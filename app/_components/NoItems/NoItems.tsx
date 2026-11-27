import Link from "next/link";
import { ArrowRight, PackageOpen, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface INoItemsProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  tone?: "primary" | "red";
  action?: { label: string; href: string };
  className?: string;
}

const tones = {
  primary: {
    halo: "bg-primary-100",
    circle: "bg-primary-50 text-primary-600 ring-primary-100",
    dot: "bg-primary-400",
  },
  red: {
    halo: "bg-red-100",
    circle: "bg-red-50 text-red-500 ring-red-100",
    dot: "bg-red-400",
  },
};

// Empty state for any list: wishlist, cart, orders, search results...
const NoItems = ({
  title,
  description,
  icon: Icon = PackageOpen,
  tone = "primary",
  action = { label: "Start Shopping", href: "/products" },
  className,
}: INoItemsProps) => {
  const colors = tones[tone];

  return (
    <div
      className={cn(
        "mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center",
        className,
      )}
    >
      <div className="relative mb-8 flex size-32 items-center justify-center">
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 rounded-full opacity-60 motion-safe:animate-ping animation-duration:[3s]",
            colors.halo,
          )}
        />
        <span
          className={cn(
            "relative flex size-24 items-center justify-center rounded-full shadow-sm ring-8 motion-safe:animate-float",
            colors.circle,
          )}
        >
          <Icon className="size-10" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-3 right-2 size-2.5 rounded-full",
            colors.dot,
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "absolute bottom-5 left-1 size-1.5 rounded-full opacity-70",
            colors.dot,
          )}
        />
      </div>

      <h2 className="mb-2 text-2xl font-bold text-gray-800">{title}</h2>
      {description && (
        <p className="mb-8 leading-relaxed text-gray-500">{description}</p>
      )}

      <Link
        href={action.href}
        className="group flex items-center gap-2 rounded-full bg-primary-600 px-7 py-3 font-semibold text-white shadow-lg shadow-primary-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-600/30"
      >
        {action.label}
        <ArrowRight
          className="size-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
};

export default NoItems;
