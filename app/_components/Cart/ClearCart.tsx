"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { clearCart } from "@/services/actions/cart.actions";

const ClearCart = () => {
  const router = useRouter();
  const [isClearing, setIsClearing] = useState(false);

  async function handleClear() {
    // Removes everything at once, so ask first
    if (!window.confirm("Remove all items from your cart?")) return;

    setIsClearing(true);
    const toastId = toast.loading("Clearing your cart...");
    const result = await clearCart();

    if (result.ok) {
      toast.success("Your cart is empty now", { id: toastId });
      router.refresh();
    } else {
      toast.error(result.message ?? "Could not clear the cart", {
        id: toastId,
      });
      setIsClearing(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClear}
      disabled={isClearing}
      className="group flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Trash2 className="size-4 transition-transform group-hover:-rotate-12" />
      Clear all items
    </button>
  );
};

export default ClearCart;
