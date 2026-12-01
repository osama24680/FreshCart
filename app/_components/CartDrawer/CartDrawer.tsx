"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  LoaderCircle,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";
import { deleteCartItem } from "@/services/actions/cart.actions";
import { useCartDrawer } from "./CartDrawerContext";

const FREE_SHIPPING_FROM = 500; // same as the cart page

// Slides in from the right after "Add to cart": a quick look without leaving the page
const CartDrawer = () => {
  const { isOpen, cart, justAddedId, close, reload } = useCartDrawer();
  const router = useRouter();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [removingId, setRemovingId] = useState<string>();

  // While open: lock page scroll, Escape closes, focus the close button
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  async function remove(productId: string) {
    setRemovingId(productId);
    const result = await deleteCartItem(productId);
    if (result.ok) {
      await reload();
      router.refresh(); // Navbar cart count
    } else toast.error(result.message ?? "Could not remove item");
    setRemovingId(undefined);
  }

  const total = cart?.total ?? 0;
  const left = Math.max(0, FREE_SHIPPING_FROM - total);
  const progress = Math.min(100, (total / FREE_SHIPPING_FROM) * 100);
  const count = cart?.items.reduce((sum, item) => sum + item.count, 0) ?? 0;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={close}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px] transition-opacity duration-300",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={cn(
          "fixed inset-y-0 right-0 z-[61] flex w-full max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <h2
            id="cart-drawer-title"
            className="flex items-center gap-2 text-lg font-bold text-gray-800"
          >
            <ShoppingBag className="size-5 text-primary-600" aria-hidden="true" />
            Your Cart
            {count > 0 && (
              <span className="rounded-full bg-primary-50 px-2 py-0.5 text-xs font-semibold text-primary-700">
                {count} {count === 1 ? "item" : "items"}
              </span>
            )}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close cart"
            className="flex size-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-all hover:bg-gray-200 motion-safe:hover:rotate-90"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Free shipping progress */}
        {cart && cart.items.length > 0 && (
          <div className="border-b border-gray-100 bg-primary-50/50 px-5 py-3">
            <p className="mb-2 flex items-center gap-2 text-xs font-medium text-gray-600">
              <Truck className="size-4 text-primary-600" aria-hidden="true" />
              {left > 0 ? (
                <>
                  Add{" "}
                  <span className="font-bold text-primary-700">
                    {left.toLocaleString()} EGP
                  </span>{" "}
                  for free shipping
                </>
              ) : (
                <span className="font-semibold text-primary-700">
                  You&apos;ve unlocked free shipping 🎉
                </span>
              )}
            </p>
            <div className="h-1.5 overflow-hidden rounded-full bg-primary-100">
              <div
                style={{ width: `${progress}%` }}
                className="h-full rounded-full bg-linear-to-r from-primary-500 to-primary-400 transition-[width] duration-700 ease-out"
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {!cart ? (
            <div className="flex h-full items-center justify-center">
              <LoaderCircle
                className="size-6 animate-spin text-primary-600"
                aria-label="Loading your cart"
              />
            </div>
          ) : !cart.items.length ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="mb-4 flex size-16 items-center justify-center rounded-full bg-primary-50 text-primary-600 motion-safe:animate-float">
                <ShoppingBag className="size-7" aria-hidden="true" />
              </span>
              <p className="font-semibold text-gray-800">Your cart is empty</p>
              <p className="mt-1 text-sm text-gray-500">
                Sign in or add something to get started.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {cart.items.map((item, i) => {
                const isNew = item.product._id === justAddedId;
                const isRemoving = removingId === item.product._id;
                return (
                  <li
                    key={item._id}
                    style={{ animationDelay: `${i * 50}ms` }}
                    className={cn(
                      "group relative flex gap-3 rounded-xl border p-2.5 transition-all motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-4 motion-safe:fill-mode-both",
                      isNew
                        ? "border-primary-200 bg-primary-50/60 ring-2 ring-primary-500/20"
                        : "border-gray-100",
                      isRemoving && "opacity-50",
                    )}
                  >
                    <Link
                      href={`/products/${item.product._id}`}
                      onClick={close}
                      className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-white"
                    >
                      <Image
                        src={item.product.imageCover}
                        alt={item.product.title}
                        fill
                        sizes="64px"
                        className="object-contain p-1 transition-transform duration-300 motion-safe:group-hover:scale-110"
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      {isNew && (
                        <span className="mb-0.5 flex items-center gap-1 text-[11px] font-bold text-primary-700 motion-safe:animate-in motion-safe:zoom-in-75">
                          <Check className="size-3" aria-hidden="true" />
                          Just added
                        </span>
                      )}
                      <Link
                        href={`/products/${item.product._id}`}
                        onClick={close}
                        className="line-clamp-2 text-sm font-medium text-gray-800 transition-colors hover:text-primary-600"
                      >
                        {item.product.title}
                      </Link>
                      <p className="mt-1 text-xs text-gray-500">
                        {item.count} ×{" "}
                        <span className="font-semibold text-gray-800">
                          {item.price.toLocaleString()} EGP
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(item.product._id)}
                      disabled={isRemoving}
                      aria-label={`Remove ${item.product.title} from cart`}
                      className="flex size-8 shrink-0 items-center justify-center self-center rounded-lg text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500"
                    >
                      {isRemoving ? (
                        <LoaderCircle className="size-4 animate-spin" />
                      ) : (
                        <Trash2 className="size-4" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer: total + actions */}
        {cart && cart.items.length > 0 && (
          <div className="space-y-3 border-t border-gray-100 px-5 py-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span className="text-xl font-bold text-gray-900">
                {total.toLocaleString()} EGP
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={close}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 py-3 font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700 motion-safe:hover:-translate-y-0.5"
            >
              Checkout
              <ArrowRight
                className="size-4 transition-transform motion-safe:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/cart"
              onClick={close}
              className="block w-full rounded-xl border-2 border-gray-200 py-2.5 text-center font-semibold text-gray-700 transition-colors hover:border-primary-200 hover:text-primary-700"
            >
              View Cart
            </Link>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
