import { Zap, Mail, Smartphone, Star, Tag, Truck } from "lucide-react";
import Reveal from "../Reveal/Reveal";
import NewsletterForm from "./NewsletterForm";
import { AppleLogo, GooglePlayLogo } from "./StoreIcons";

const perks = [
  { Icon: Zap, label: "Early Access to Drops" },
  { Icon: Truck, label: "Free Delivery Codes" },
  { Icon: Tag, label: "Members-Only Deals" },
];

// TODO: replace "#" with the real store links once the app is published
const stores = [
  { Logo: AppleLogo, small: "Download on", name: "App Store", href: "#" },
  { Logo: GooglePlayLogo, small: "Get it on", name: "Google Play", href: "#" },
];

const Newsletter = () => {
  return (
    <section className="py-16">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gray-950 text-white shadow-lift">
            <span className="pointer-events-none absolute top-0 right-0 size-80 translate-x-1/4 -translate-y-1/2 rounded-full bg-linear-to-br from-primary-500/30 to-transparent blur-3xl" />
            <span className="pointer-events-none absolute bottom-0 left-0 size-64 -translate-x-1/4 translate-y-1/2 rounded-full bg-linear-to-tr from-iris-500/30 to-transparent blur-3xl" />

            <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-5 lg:p-14">
              <div className="space-y-6 lg:col-span-3">
                <div className="group/badge flex items-center gap-4">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-500 to-primary-700 text-white shadow-lg shadow-primary-600/30 transition-transform duration-300 group-hover/badge:-rotate-6">
                    <Mail className="size-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold tracking-wide text-primary-400 uppercase">
                      Newsletter
                    </p>
                    <p className="text-xs text-gray-400">50,000+ members</p>
                  </div>
                </div>

                <div>
                  <h2 className="text-3xl leading-snug font-bold text-balance text-white lg:text-5xl">
                    Join the Vendora Club,{" "}
                    <span className="text-primary-400">shop first.</span>
                  </h2>
                  <p className="mt-3 text-lg text-gray-400">
                    New arrivals, early sale access &amp; members-only perks.
                  </p>
                </div>

                <ul className="flex flex-wrap gap-3">
                  {perks.map(({ Icon, label }) => (
                    <li
                      key={label}
                      className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 transition-all duration-300 hover:border-primary-400/60 hover:bg-white/10 motion-safe:hover:-translate-y-0.5"
                    >
                      <span className="flex size-7 items-center justify-center rounded-lg bg-primary-500/15 text-primary-400">
                        <Icon className="size-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium text-gray-200">
                        {label}
                      </span>
                    </li>
                  ))}
                </ul>

                <NewsletterForm />
              </div>

              <div className="lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-8">
                <div className="flex h-full flex-col justify-center">
                  <div className="group/app relative overflow-hidden rounded-3xl bg-linear-to-br from-primary-500 to-primary-700 p-6 text-white sm:p-8">
                    {/* Glows swell slowly when the card is hovered */}
                    <span className="absolute top-0 right-0 size-32 rounded-full bg-white/20 blur-2xl transition-transform duration-700 group-hover/app:scale-150" />
                    <span className="absolute bottom-0 left-0 size-24 rounded-full bg-gray-950/20 blur-2xl transition-transform duration-700 group-hover/app:scale-150" />

                    <div className="relative space-y-5">
                      <p className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs font-semibold text-white">
                        <Smartphone className="size-3.5" aria-hidden="true" />
                        MOBILE APP
                      </p>
                      <h3 className="text-2xl leading-tight font-bold">
                        Shop Faster on Our App
                      </h3>
                      <p className="text-sm leading-relaxed text-white/80">
                        Get app-exclusive deals &amp; 15% off your first order.
                      </p>

                      <div className="flex flex-col gap-3 pt-2">
                        {stores.map(({ Logo, small, name, href }) => (
                          <a
                            key={name}
                            href={href}
                            className="flex items-center gap-3 rounded-xl border border-white/20 bg-gray-950/25 px-4 py-3 backdrop-blur-sm transition-all hover:border-white/40 hover:bg-gray-950/40 motion-safe:hover:scale-[1.02]"
                          >
                            <Logo />
                            <span>
                              <span className="block text-[10px] tracking-wide text-white/70 uppercase">
                                {small}
                              </span>
                              <span className="-mt-0.5 block text-sm font-semibold">
                                {name}
                              </span>
                            </span>
                          </a>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 pt-2 text-sm">
                        <span
                          role="img"
                          aria-label="Rated 4.9 out of 5"
                          className="flex text-white"
                        >
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="size-3.5 fill-current" />
                          ))}
                        </span>
                        <span className="text-white/80">
                          4.9 • 100K+ downloads
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Newsletter;
