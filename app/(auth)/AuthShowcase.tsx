import {
  BadgeCheck,
  Gem,
  Headphones,
  Shirt,
  ShoppingBag,
  Smartphone,
  Star,
  Watch,
} from "lucide-react";

const tiles = [
  { Icon: Shirt, label: "Fashion", className: "top-[12%] left-[10%] motion-safe:animate-[float_8s_ease-in-out_infinite]" },
  { Icon: Headphones, label: "Audio", className: "top-[8%] right-[12%] motion-safe:animate-[float_9s_ease-in-out_1s_infinite]" },
  { Icon: Watch, label: "Watches", className: "top-[44%] left-[4%] motion-safe:animate-[float_7s_ease-in-out_0.5s_infinite]" },
  { Icon: Smartphone, label: "Phones", className: "top-[50%] right-[6%] motion-safe:animate-[float_10s_ease-in-out_1.5s_infinite]" },
];

// Left side of the auth pages: an ink card with floating category tiles
// around a big coral bag (replaces the old grocery photo).
const AuthShowcase = ({
  title,
  text,
}: {
  title: string;
  text: string;
}) => {
  return (
    <div className="page-hero relative m-0! flex h-full min-h-[34rem] flex-col justify-end overflow-hidden p-10 text-white">
      <div aria-hidden="true" className="absolute inset-0">
        <span className="absolute top-[22%] left-1/2 flex size-40 -translate-x-1/2 items-center justify-center rounded-[2.5rem] bg-linear-to-br from-primary-400 to-primary-700 shadow-2xl shadow-primary-900/50 motion-safe:animate-[float_6s_ease-in-out_infinite]">
          <ShoppingBag strokeWidth={1.25} className="size-20" />
          <Gem className="absolute -top-3 -right-3 size-9 rounded-xl bg-white p-2 text-gray-900 shadow-lg" />
        </span>
        {tiles.map(({ Icon, label, className }) => (
          <span
            key={label}
            className={`absolute flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3 py-2 text-sm font-semibold backdrop-blur-md ${className}`}
          >
            <Icon className="size-4 text-primary-300" />
            {label}
          </span>
        ))}
      </div>

      <div className="relative">
        <p className="mb-3 inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-semibold">
          <Star className="size-3.5 fill-amber-400 text-amber-400" />
          4.9 from 12,000+ shoppers
        </p>
        <h2 className="mb-2 text-3xl leading-tight font-extrabold text-balance">
          {title}
        </h2>
        <p className="max-w-sm text-white/70">{text}</p>
        <p className="mt-6 flex items-center gap-2 text-sm text-white/60">
          <BadgeCheck className="size-4 text-primary-400" />
          Authentic brands · Secure checkout · Easy returns
        </p>
      </div>
    </div>
  );
};

export default AuthShowcase;
