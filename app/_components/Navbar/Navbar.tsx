import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  Headset,
  Heart,
  Package,
  ShoppingCart,
} from "lucide-react";
import CategoryMenu from "./CategoryMenu";
import MobileMenu from "./MobileMenu";
import { navLinks } from "./navLinks";
import NavUser from "./NavUser";
import SearchBar from "./SearchBar";
import WishlistCount from "./WishlistCount";
import CartCount from "./CartCount";
import OrdersCount from "./OrdersCount";
import { Suspense } from "react";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* The blur lives on its own layer: on the header itself it would trap
          the mobile drawer's position:fixed inside the header's height. */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-white/90 backdrop-blur-md supports-backdrop-filter:bg-white/80"
      />
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4 lg:h-18 lg:gap-8">
          <Link href="/" className="shrink-0">
            <Image
              src="/images/freshcart-logo.svg"
              alt="FreshCart"
              width={160}
              height={31}
              preload
              className="h-6 w-auto lg:h-8"
            />
          </Link>

          <SearchBar />

          <nav className="hidden items-center gap-6 xl:flex" aria-label="Main">
            {navLinks.map((link) =>
              link.label === "Categories" ? (
                <div key={link.href} className="group relative">
                  <button
                    type="button"
                    aria-haspopup="true"
                    className="flex items-center gap-1.5 py-2 font-medium text-gray-700 transition-colors hover:text-primary-600"
                  >
                    Categories
                    <ChevronDown className="size-2.5 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" />
                  </button>
                  <div className="invisible absolute top-full left-0 pt-1 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="min-w-50 rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
                      <CategoryMenu />
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group/nav relative py-2 font-medium text-gray-700 transition-colors hover:text-primary-600"
                >
                  {link.label}
                  {/* Underline that grows out from the centre */}
                  <span className="absolute bottom-0.5 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-primary-600 transition-all duration-300 group-hover/nav:w-full" />
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-1 lg:gap-2">
            <Link
              href="/contact"
              className="mr-2 hidden items-center gap-2 border-r border-gray-200 pr-3 transition-opacity hover:opacity-80 lg:flex"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-primary-50">
                <Headset className="size-4 text-primary-600" />
              </span>
              <span className="text-xs">
                <span className="block text-gray-500">Support</span>
                <span className="block font-semibold text-gray-700">
                  24/7 Help
                </span>
              </span>
            </Link>

            <Link
              href="/wishlist"
              title="Wishlist"
              aria-label="Wishlist"
              className="group relative rounded-full p-2.5 transition-colors hover:bg-gray-100"
            >
              <Heart className="size-5 text-gray-500 transition-all group-hover:scale-110 group-hover:fill-red-500 group-hover:text-red-500" />
              {/* fallback null: the heart shows right away, the number joins when ready */}
              <Suspense fallback={null}>
                <WishlistCount />
              </Suspense>
            </Link>
            <Link
              href="/cart"
              title="Cart"
              aria-label="Cart"
              className="group relative rounded-full p-2.5 transition-colors hover:bg-gray-100"
            >
              <ShoppingCart className="size-5 text-gray-500 transition-all group-hover:-rotate-12 group-hover:text-primary-600" />
              <Suspense fallback={null}>
                <CartCount />
              </Suspense>
            </Link>
            <Link
              href="/allorders"
              title="My Orders"
              aria-label="My Orders"
              className="group relative rounded-full p-2.5 transition-colors hover:bg-gray-100"
            >
              <Package className="size-5 text-gray-500 transition-all group-hover:-translate-y-0.5 group-hover:text-blue-600" />
              <Suspense fallback={null}>
                <OrdersCount />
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
    </header>
  );
};

export default Navbar;
