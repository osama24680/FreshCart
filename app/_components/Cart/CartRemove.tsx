"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { deleteCartItem } from "@/services/actions/cart.actions";

interface IProps {
  productId: string;
  title: string;
}

const CartRemove = ({ productId, title }: IProps) => {
  const router = useRouter();
  const [isRemoving, setIsRemoving] = useState(false);

  async function handleRemove() {
    setIsRemoving(true);
    const toastId = toast.loading("Removing...");
    const result = await deleteCartItem(productId);

    if (result.ok) {
      toast.success("Removed from your cart", { id: toastId, icon: "🗑️" });
      router.refresh(); // the item disappears and the totals update
    } else {
      toast.error(result.message ?? "Could not remove item", { id: toastId });
      setIsRemoving(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleRemove}
      disabled={isRemoving}
      title="Remove"
      aria-label={`Remove ${title} from cart`}
      className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-red-100 bg-red-50 text-red-500 transition-all hover:rotate-6 hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isRemoving ? (
        <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        <Trash2 className="size-4" aria-hidden="true" />
      )}
    </button>
  );
};

export default CartRemove;
