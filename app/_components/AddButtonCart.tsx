"use client";
import {
  addProductToCart,
  updateCartItemQuantity,
} from "@/services/actions/cart.actions";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";
import toast from "react-hot-toast";
import { useCartDrawer } from "./CartDrawer/CartDrawerContext";

interface IProductProps {
  type: "button";
  title: string;
  ariaLabel: string;
  className: string;
  productId: string;
  quantity?: number;
  disabled?: boolean;
  children: ReactNode;
}
export function AddButton({
  type,
  title,
  ariaLabel,
  className,
  productId,
  quantity,
  children,
  disabled,
}: IProductProps) {
  const router = useRouter();
  const drawer = useCartDrawer();

  async function handleCart() {
    const toastId = toast.loading("Adding to cart...");
    const result = quantity
      ? await updateCartItemQuantity(quantity, productId)
      : await addProductToCart(productId);

    if ("alreadyInCart" in result && result.alreadyInCart) {
      toast(result.message, { id: toastId, icon: "🛒" });
      return;
    }
    if (!result.ok) {
      toast.error(result.message ?? "Could not add to cart", { id: toastId });
      return;
    }
    // Success: the drawer slides in and shows it, no toast needed
    toast.dismiss(toastId);
    drawer.open(productId);
    router.refresh(); // update the Navbar cart count
  }
  return (
    <button
      onClick={handleCart}
      className={className}
      aria-label={ariaLabel}
      title={title}
      type={type}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
