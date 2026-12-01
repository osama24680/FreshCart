import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { sectionHeadingProps } from "@/interfaces";

// Vendora heading: a small coral "eyebrow" line, then a big two-tone title
const SectionHeading = ({ title, highlight, link }: sectionHeadingProps) => {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="group/heading">
        <span className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-primary-600 uppercase">
          <span className="h-px w-6 bg-primary-500 transition-all duration-300 group-hover/heading:w-10" />
          Vendora picks
        </span>
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          {title} <span className="text-gray-500">{highlight}</span>
        </h2>
      </div>

      {link && (
        <Link
          href={link.href}
          className="group/link flex items-center gap-2 self-start rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-800 transition-all hover:border-gray-900 hover:bg-gray-900 hover:text-white sm:self-auto"
        >
          {link.label}
          <ArrowUpRight className="size-4 transition-transform duration-300 motion-safe:group-hover/link:rotate-45" />
        </Link>
      )}
    </div>
  );
};

export default SectionHeading;
