import { Headset, RotateCcw, ShieldHalf, Truck } from "lucide-react";

const features = [
  { Icon: Truck, title: "Free Shipping", text: "On orders over 500 EGP" },
  { Icon: RotateCcw, title: "Easy Returns", text: "14-day return policy" },
  { Icon: ShieldHalf, title: "Secure Payment", text: "100% secure checkout" },
  { Icon: Headset, title: "24/7 Support", text: "Contact us anytime" },
];

// Sits right above the footer on every page: one rounded panel split into
// four cells by hairlines (a grid with 1px gaps over a tinted background).
const Features = () => {
  return (
    <section aria-label="Store features" className="container pt-6 pb-12">
      <div className="grid gap-px overflow-hidden rounded-3xl bg-gray-200/70 ring-1 ring-gray-200/70 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ Icon, title, text }) => (
          <div
            key={title}
            className="group flex items-center gap-4 bg-white p-6 transition-colors duration-300 hover:bg-gray-50"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gray-900 text-white transition-all duration-300 group-hover:bg-primary-500 motion-safe:group-hover:-rotate-6">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-gray-900">{title}</p>
              <p className="text-sm text-gray-500">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
