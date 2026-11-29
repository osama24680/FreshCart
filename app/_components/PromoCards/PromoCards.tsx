import {
  BadgeCheck,
  Headset,
  RotateCcw,
  ShieldHalf,
  Truck,
  Zap,
} from "lucide-react";

const promises = [
  { Icon: Truck, text: "Free shipping over 500 EGP" },
  { Icon: RotateCcw, text: "14-day easy returns" },
  { Icon: ShieldHalf, text: "100% secure payment" },
  { Icon: BadgeCheck, text: "Authentic brands only" },
  { Icon: Zap, text: "Same-day delivery in Cairo" },
  { Icon: Headset, text: "24/7 real-human support" },
];

// A ticker of store promises that scrolls forever (pauses on hover).
// The list is drawn twice so the loop has no gap; the copy is aria-hidden.
const PromoCards = () => {
  const row = (hidden?: boolean) => (
    <ul
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-10 pr-10 motion-safe:animate-marquee motion-safe:group-hover:[animation-play-state:paused]"
    >
      {promises.map(({ Icon, text }) => (
        <li
          key={text}
          className="flex items-center gap-3 font-heading text-sm font-semibold whitespace-nowrap text-white sm:text-base"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-white/10">
            <Icon className="size-4 text-primary-400" />
          </span>
          {text}
          <span aria-hidden="true" className="ml-7 size-1.5 rounded-full bg-primary-500" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Why shop with us" className="container pb-4">
      <div className="group flex overflow-hidden rounded-2xl bg-gray-900 py-4 [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
        {row()}
        {row(true)}
      </div>
    </section>
  );
};

export default PromoCards;
