"use client";
import {
  addProductToCart,
  updateCartItemQuantity,
} from "@/api/actions/cart.actions";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";
import toast from "react-hot-toast";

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

  async function handleCart() {
    const toastId = toast.loading("Adding to cart...");
    if (quantity) {
      const result = await updateCartItemQuantity(quantity, productId);
      if (result.ok) {
        toast.success(`${quantity} items added to cart 🛒`, { id: toastId });
        router.refresh(); // update the Navbar cart count
      } else {
        toast.error(result.message ?? "Could not add to cart", { id: toastId });
      }
    } else {
      const result = await addProductToCart(productId);
      if (result.ok) {
        toast.success("Added to cart 🛒", { id: toastId });
        router.refresh(); // update the Navbar cart count
      } else {
        toast.error(result.message ?? "Could not add to cart", { id: toastId });
      }
    }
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
