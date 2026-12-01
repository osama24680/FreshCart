"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Minus, Plus } from "lucide-react";
import toast from "react-hot-toast";
import { updateCartItemQuantity } from "@/services/actions/cart.actions";
import { cn } from "@/lib/utils";

interface IProps {
  productId: string;
  count: number;
  stock: number;
}

const stepClass =
  "flex size-8 items-center justify-center rounded-lg transition-all disabled:cursor-not-allowed";

// − 2 + stepper. Shows the new number right away, then saves it
const CartQuantity = ({ productId, count, stock }: IProps) => {
  const router = useRouter();
  const [value, setValue] = useState(count);
  const [isSaving, setIsSaving] = useState(false);

  async function change(next: number) {
    const previous = value;
    setValue(next); // optimistic: the number changes before the API answers
    setIsSaving(true);

    const result = await updateCartItemQuantity(next, productId);
    if (result.ok) {
      router.refresh(); // new totals from the server
    } else {
      setValue(previous); // undo
      toast.error(result.message ?? "Could not update quantity");
    }
    setIsSaving(false);
  }

  return (
    <div className="inline-flex items-center gap-1 rounded-xl border border-gray-200 bg-white p-1">
      <button
        type="button"
        onClick={() => change(value - 1)}
        disabled={value <= 1 || isSaving}
        aria-label="Decrease quantity"
        className={cn(
          stepClass,
          "text-gray-600 hover:bg-gray-100 disabled:text-gray-300 disabled:hover:bg-transparent",
        )}
      >
        <Minus className="size-4" />
      </button>

      <span
        className="flex w-8 justify-center font-semibold text-gray-800"
        aria-live="polite"
      >
        {isSaving ? (
          <LoaderCircle
            className="size-4 animate-spin text-primary-600"
            aria-label="Saving"
          />
        ) : (
          value
        )}
      </span>

      <button
        type="button"
        onClick={() => change(value + 1)}
        disabled={value >= stock || isSaving}
        aria-label="Increase quantity"
        className={cn(
          stepClass,
          "bg-primary-600 text-white shadow-sm hover:bg-primary-700 disabled:bg-gray-200 disabled:shadow-none",
        )}
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
};

export default CartQuantity;
