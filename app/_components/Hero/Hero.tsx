import Link from "next/link";
import { ArrowUpRight, Headphones, Shirt, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import Carousel from "../Carousel/Carousel";

const tiles: {
  label: string;
  title: string;
  href: string;
  Icon: LucideIcon;
  box: string;
  icon: string;
}[] = [
  {
    label: "Up to 30% off",
    title: "Women's Fashion",
    href: "/products?category=6439d58a0049ad0b52b9003f",
    Icon: Shirt,
    box: "bg-primary-50 hover:bg-primary-100",
    icon: "text-primary-500",
  },
  {
    label: "Top brands",
    title: "Electronics",
    href: "/products?category=6439d2d167d9aa4ca970649f",
    Icon: Headphones,
    box: "bg-iris-50 hover:bg-iris-100",
    icon: "text-iris-500",
  },
];

// Bento hero: a big slider on the left, two category tiles stacked on the right
const Hero = () => {
  return (
    <section className="container pt-4 pb-8 lg:pt-6">
      <div className="grid gap-4 lg:grid-cols-[1fr_20rem] xl:grid-cols-[1fr_24rem]">
        <Carousel />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {tiles.map(({ label, title, href, Icon, box, icon }) => (
            <Link
              key={title}
              href={href}
              className={cn(
                "group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-3xl p-6 transition-colors duration-300",
                box,
              )}
            >
              <span className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
                {label}
              </span>
              <span className="relative z-10 flex items-end justify-between gap-4">
                <span className="font-heading text-2xl leading-tight font-bold text-gray-900">
                  {title}
                </span>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gray-900 text-white transition-transform duration-300 motion-safe:group-hover:rotate-45">
                  <ArrowUpRight className="size-4" />
                </span>
              </span>
              {/* Big icon peeking from the corner; it rises on hover */}
              <Icon
                aria-hidden="true"
                strokeWidth={1.25}
                className={cn(
                  "absolute -top-4 -right-4 size-36 opacity-25 transition-transform duration-500 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:-rotate-6",
                  icon,
                )}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
