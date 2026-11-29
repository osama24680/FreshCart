"use client";
import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Gem,
  Headphones,
  Laptop,
  type LucideIcon,
  Shirt,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Truck,
  Watch,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

// Each slide draws its own "product stack" from icons instead of a photo,
// so the hero never looks like a grocery shop (or any single category).
const slides: {
  eyebrow: string;
  title: string;
  text: string;
  bg: string;
  glow: string;
  Icons: [LucideIcon, LucideIcon, LucideIcon];
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
}[] = [
  {
    eyebrow: "New Season Drop",
    title: "Style that moves with you",
    text: "Fresh fits for him and her, up to 30% off this week.",
    bg: "from-gray-950 via-gray-900 to-gray-800",
    glow: "bg-primary-500/40",
    Icons: [Shirt, Gem, ShoppingBag],
    primary: { label: "Shop Fashion", href: "/products?category=6439d58a0049ad0b52b9003f" },
    secondary: { label: "All Products", href: "/products" },
  },
  {
    eyebrow: "Tech Week",
    title: "Smarter gear, sharper prices",
    text: "Phones, laptops and audio from the brands you trust.",
    bg: "from-iris-600 via-gray-900 to-gray-950",
    glow: "bg-iris-500/50",
    Icons: [Smartphone, Headphones, Laptop],
    primary: { label: "Shop Electronics", href: "/products?category=6439d2d167d9aa4ca970649f" },
    secondary: { label: "Browse Brands", href: "/brands" },
  },
  {
    eyebrow: "Delivered Fast",
    title: "Order today, unbox tomorrow",
    text: "Free delivery on orders over 500 EGP. Easy 14-day returns.",
    bg: "from-primary-700 via-primary-600 to-primary-500",
    glow: "bg-white/30",
    Icons: [Truck, Watch, Zap],
    primary: { label: "Start Shopping", href: "/products" },
    secondary: { label: "Categories", href: "/categories" },
  },
];

const arrowClass =
  "z-10 hidden size-11 rounded-xl border-white/15 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-gray-900 md:flex [&_svg:not([class*='size-'])]:size-4.5";

const reveal = (active: boolean, delay: string) =>
  cn(
    "transition-all duration-500",
    delay,
    active ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
  );

const SLIDE_MS = 6000;

export default function HeroCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <section
      className="relative h-full overflow-hidden rounded-3xl"
      aria-label="Featured offers"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Carousel setApi={setApi} opts={{ loop: true }} className="h-full [&>div:first-child]:h-full">
        <CarouselContent className="ml-0 h-full">
          {slides.map((slide, i) => {
            const active = i === current;
            const [Big, Mid, Small] = slide.Icons;
            return (
              // inert: off-screen slides can't be reached with the keyboard
              <CarouselItem key={slide.title} className="pl-0" inert={!active}>
                <div
                  className={cn(
                    "relative flex h-full min-h-96 items-center overflow-hidden bg-linear-to-br text-white lg:min-h-[28rem]",
                    slide.bg,
                  )}
                >
                  {/* Dotted grid texture + a coloured glow */}
                  <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] bg-size-[22px_22px]" />
                  <span
                    className={cn(
                      "pointer-events-none absolute -right-20 -bottom-24 size-96 rounded-full blur-3xl",
                      slide.glow,
                    )}
                  />

                  {/* The "product stack": three floating tiles */}
                  <div
                    aria-hidden="true"
                    className="absolute top-1/2 right-[6%] hidden size-72 -translate-y-1/2 xl:block"
                  >
                    <span className="absolute inset-6 flex items-center justify-center rounded-[2.5rem] border border-white/15 bg-white/10 shadow-2xl backdrop-blur-md motion-safe:animate-[float_9s_ease-in-out_infinite]">
                      <Big strokeWidth={1.25} className="size-28" />
                    </span>
                    <span className="absolute -top-2 -left-6 flex size-20 items-center justify-center rounded-2xl bg-white text-gray-900 shadow-xl motion-safe:animate-[float_7s_ease-in-out_1s_infinite]">
                      <Mid className="size-9" />
                    </span>
                    <span className="absolute -right-4 bottom-2 flex size-16 items-center justify-center rounded-2xl bg-primary-500 shadow-xl shadow-primary-900/30 motion-safe:animate-[float_8s_ease-in-out_0.5s_infinite]">
                      <Small className="size-7" />
                    </span>
                  </div>

                  <div className="relative w-full px-8 py-16 sm:px-12 xl:max-w-[58%]">
                    <p
                      className={cn(
                        "mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wider uppercase backdrop-blur-sm",
                        reveal(active, "delay-75"),
                      )}
                    >
                      <Sparkles className="size-3.5 text-primary-300" />
                      {slide.eyebrow}
                    </p>
                    <h2
                      className={cn(
                        "mb-4 text-4xl leading-[1.05] font-extrabold text-balance sm:text-5xl",
                        reveal(active, "delay-150"),
                      )}
                    >
                      {slide.title}
                    </h2>
                    <p className={cn("max-w-md text-white/75", reveal(active, "delay-200"))}>
                      {slide.text}
                    </p>
                    <div className={cn("mt-8 flex flex-wrap gap-3", reveal(active, "delay-300"))}>
                      <Link
                        href={slide.primary.href}
                        className="group/cta inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-gray-900 shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
                      >
                        {slide.primary.label}
                        <ArrowUpRight className="size-4 transition-transform motion-safe:group-hover/cta:translate-x-0.5 motion-safe:group-hover/cta:-translate-y-0.5" />
                      </Link>
                      <Link
                        href={slide.secondary.href}
                        className="inline-flex items-center rounded-xl border border-white/25 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
                      >
                        {slide.secondary.label}
                      </Link>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>

        <CarouselPrevious className={cn("top-auto right-20 bottom-6 left-auto translate-y-0", arrowClass)} />
        <CarouselNext className={cn("top-auto right-6 bottom-6 translate-y-0", arrowClass)} />

        <div className="absolute bottom-6 left-8 z-10 flex items-center sm:left-12">
          {slides.map((slide, i) => (
            // The padding makes the small bar easier to tap
            <button
              key={slide.title}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === current}
              onClick={() => api?.scrollTo(i)}
              className="group/dot px-1 py-2.5"
            >
              <span
                className={cn(
                  "relative block h-1 overflow-hidden rounded-full transition-all duration-300",
                  i === current
                    ? "w-10 bg-white/30"
                    : "w-5 bg-white/30 group-hover/dot:bg-white/60",
                )}
              >
                {/* Autoplay: the active bar fills up like a timer, and when the
                    fill finishes we go to the next slide. Pausing the animation
                    (hover / focus) therefore also pauses the autoplay.
                    key={current} restarts the fill on every slide change. */}
                {i === current && (
                  <span
                    key={current}
                    onAnimationEnd={() => api?.scrollNext()}
                    style={
                      { "--slide-duration": `${SLIDE_MS}ms` } as CSSProperties
                    }
                    className={cn(
                      "absolute inset-0 origin-left rounded-full bg-white motion-safe:animate-progress",
                      paused && "[animation-play-state:paused]",
                    )}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </Carousel>
    </section>
  );
}
