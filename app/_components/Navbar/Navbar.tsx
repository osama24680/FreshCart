import Link from "next/link";
import {
  ChevronDown,
  Headset,
  Heart,
  LayoutGrid,
  Package,
  ShoppingBag,
  Zap,
} from "lucide-react";
import Logo from "../Logo/Logo";
import CategoryMenu from "./CategoryMenu";
import MobileMenu from "./MobileMenu";
import { navLinks } from "./navLinks";
import NavUser from "./NavUser";
import SearchBar from "./SearchBar";
import WishlistCount from "./WishlistCount";
import CartCount from "./CartCount";
import OrdersCount from "./OrdersCount";
import { Suspense } from "react";

const iconLink =
  "group relative flex size-11 items-center justify-center rounded-xl text-gray-600 transition-all duration-300 hover:bg-gray-100 hover:text-gray-900";

// Two-tier header: tier 1 = logo, search and actions; tier 2 (desktop) =
// a navigation rail with the category menu on the left and perks on the right.
const Navbar = () => {
  return (
    <header className="sticky top-0 z-40">
      {/* The blur lives on its own layer: on the header itself it would trap
          the mobile drawer's position:fixed inside the header's height. */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 border-b border-gray-200/70 bg-white/90 backdrop-blur-md supports-backdrop-filter:bg-white/80"
      />
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="flex h-16 items-center justify-between gap-4 lg:h-20 lg:gap-10">
          <Link href="/" aria-label="Vendora home" className="shrink-0">
            <Logo />
          </Link>

          <SearchBar />

          <div className="flex items-center gap-1">
            <Link href="/wishlist" title="Wishlist" aria-label="Wishlist" className={iconLink}>
              <Heart className="size-5 transition-all group-hover:scale-110 group-hover:fill-primary-500 group-hover:text-primary-500" />
              {/* fallback null: the heart shows right away, the number joins when ready */}
              <Suspense fallback={null}>
                <WishlistCount />
              </Suspense>
            </Link>
            <Link href="/allorders" title="My Orders" aria-label="My Orders" className={iconLink}>
              <Package className="size-5 transition-all group-hover:-translate-y-0.5" />
              <Suspense fallback={null}>
                <OrdersCount />
              </Suspense>
            </Link>
            <Link
              href="/cart"
              title="Cart"
              aria-label="Cart"
              className="group relative ml-1 flex size-11 items-center justify-center rounded-xl bg-gray-900 text-white shadow-lg shadow-gray-900/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-600 hover:shadow-primary-600/30"
            >
              <ShoppingBag className="size-5 transition-transform group-hover:-rotate-8" />
              <Suspense fallback={null}>
                <CartCount />
              </Suspense>
            </Link>

            {/* Client component: rendered here, not called like a function */}
            <NavUser />

            {/* MobileMenu is a client component, so it can't call these server
                components itself: the Navbar renders them and passes them in */}
            <MobileMenu
              wishlistBadge={
                <Suspense fallback={null}>
                  <WishlistCount />
                </Suspense>
              }
              cartBadge={
                <Suspense fallback={null}>
                  <CartCount />
                </Suspense>
              }
              ordersBadge={
                <Suspense fallback={null}>
                  <OrdersCount />
                </Suspense>
              }
            />
          </div>
        </div>
      </div>

      {/* Tier 2: navigation rail (desktop) */}
      <div className="hidden border-t border-gray-100 xl:block">
        <div className="flex h-12 w-full items-center justify-between px-4 sm:px-6 lg:px-10">
          <nav className="flex items-center gap-2" aria-label="Main">
            {navLinks.map((link) =>
              link.label === "Categories" ? (
                <div key={link.href} className="group relative order-first mr-4">
                  <button
                    type="button"
                    aria-haspopup="true"
                    className="flex h-9 items-center gap-2 rounded-lg bg-primary-50 px-3.5 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-100"
                  >
                    <LayoutGrid className="size-4" />
                    Browse Categories
                    <ChevronDown className="size-3.5 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" />
                  </button>
                  <div className="invisible absolute top-full left-0 pt-2 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="min-w-56 rounded-2xl border border-gray-100 bg-white p-2 shadow-lift">
                      <CategoryMenu />
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group/nav relative rounded-lg px-3 py-1.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900"
                >
                  {link.label}
                  {/* Coral dot that pops under the hovered link */}
                  <span className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 scale-0 rounded-full bg-primary-500 transition-transform duration-300 motion-safe:group-hover/nav:scale-100" />
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <Zap className="size-4 text-primary-500" />
              Same-day delivery in Cairo
            </span>
            <Link
              href="/contact"
              className="flex items-center gap-2 transition-colors hover:text-gray-900"
            >
              <Headset className="size-4 text-iris-500" />
              24/7 Support
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
