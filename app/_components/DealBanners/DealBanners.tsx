import Link from "next/link";
import { ArrowRight, Flame, Footprints, Headphones, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import Reveal from "../Reveal/Reveal";
import CopyCode from "./CopyCode";

const deals = [
  {
    badge: "Deal of the Day",
    BadgeIcon: Flame,
    title: "Sound On, Price Down",
    text: "Up to 40% off headphones, speakers and smart audio",
    discount: "40%",
    code: "SOUND40",
    cta: { label: "Shop Now", href: "/products" },
    Watermark: Headphones,
    bg: "from-gray-950 via-gray-900 to-iris-600",
    btn: "text-gray-900",
    from: "left" as const,
  },
  {
    badge: "New Arrivals",
    BadgeIcon: Sparkles,
    title: "Fresh Kicks Season",
    text: "The newest sneakers and street styles just landed",
    discount: "25%",
    code: "KICKS25",
    cta: { label: "Explore Now", href: "/products?sort=newest" },
    Watermark: Footprints,
    bg: "from-primary-500 via-primary-600 to-primary-800",
    btn: "text-primary-700",
    from: "right" as const,
  },
];

const DealBanners = () => {
  return (
    // overflow-x-clip: banners start off to the side, which must not widen the page
    <section className="overflow-x-clip py-10">
      <div className="container">
        {/* Asymmetric grid: the first banner is wider (7/12), the second 5/12 */}
        <div className="grid gap-4 lg:grid-cols-12">
          {deals.map((deal, i) => (
            <Reveal
              key={deal.title}
              from={deal.from}
              className={i === 0 ? "h-full lg:col-span-7" : "h-full lg:col-span-5"}
            >
              <div
                className={cn(
                  "group relative h-full overflow-hidden rounded-3xl bg-linear-to-br p-8 text-white transition-shadow duration-500 hover:shadow-lift sm:p-10",
                  deal.bg,
                )}
              >
                {/* Decorative bubbles — they drift apart on hover */}
                <span className="absolute top-0 right-0 size-40 translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 transition-transform duration-700 group-hover:translate-x-1/3 group-hover:-translate-y-1/3 group-hover:scale-125" />
                <span className="absolute bottom-0 left-0 size-32 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/10 transition-transform duration-700 group-hover:-translate-x-1/3 group-hover:translate-y-1/3 group-hover:scale-125" />

                {/* Big faded icon in the corner that tilts on hover */}
                <deal.Watermark
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className="absolute -right-4 -bottom-6 size-44 text-white/15 transition-transform duration-700 group-hover:-rotate-12 group-hover:scale-110"
                />

                <div className="relative z-10">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-white/15 px-3 py-1 text-sm font-semibold backdrop-blur-sm">
                    <deal.BadgeIcon className="size-4 motion-safe:animate-pulse" />
                    <span>{deal.badge}</span>
                  </div>

                  <h3 className="mb-2 text-3xl font-extrabold md:text-4xl">{deal.title}</h3>
                  <p className="mb-5 text-white/95">{deal.text}</p>

                  <div className="mb-6 flex flex-wrap items-center gap-4">
                    <div className="text-4xl leading-none font-black tracking-tight">
                      {deal.discount}
                      <span className="ml-1 text-lg font-bold">OFF</span>
                    </div>
                    <CopyCode code={deal.code} />
                  </div>

                  <Link
                    href={deal.cta.href}
                    className={cn(
                      "group/btn inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold shadow-md transition-all duration-300 hover:gap-3 hover:shadow-lg",
                      deal.btn,
                    )}
                  >
                    {deal.cta.label}
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DealBanners;
