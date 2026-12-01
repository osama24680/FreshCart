"use client";
import { addDeleteWishlist } from "@/services/actions/wishlist.actions";
import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { ReactNode, useState } from "react";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";

interface IProductProps {
  type: "button";
  title: string;
  ariaLabel: string;
  className: string;
  disabled?: boolean;
  itemId: string;
  initialInWishlist?: boolean; // from the server, so the heart is right after a refresh
  // Optional text next to the heart, e.g. the product details page
  label?: { add: string; added: string };
  iconClassName?: string; // heart size, "size-4" by default
  children?: ReactNode;
}
export function AddButtonWishlist({
  type,
  title,
  ariaLabel,
  className,
  disabled,
  itemId,
  initialInWishlist = false,
  label,
  iconClassName = "size-4",
}: IProductProps) {
  const router = useRouter();
  const [inWishlist, setInWishlist] = useState<boolean>(initialInWishlist);
  async function handleWishlist() {
    const toastId = toast.loading("Updating wishlist...");
    const result = await addDeleteWishlist(itemId);

    if (!result.ok) {
      toast.error(result.message ?? "Something went wrong", { id: toastId });
    } else if (result.action === "added") {
      toast.success("Added to your wishlist ❤️", { id: toastId });
      setInWishlist(true);
    } else {
      toast.success("Removed from your wishlist", { id: toastId, icon: "💔" });
      setInWishlist(false);
    }
    // Re-render the server parts, so the Navbar count updates
    if (result.ok) router.refresh();
  }

  return (
    <button
      onClick={handleWishlist}
      className={className}
      aria-label={ariaLabel}
      title={title}
      type={type}
      disabled={disabled}
      aria-pressed={inWishlist}
    >
      {/* Added: solid red heart that pops in. Not added: outline heart */}
      <Heart
        className={cn(
          iconClassName,
          "transition-transform duration-300",
          inWishlist && "scale-110 fill-red-500 text-red-500",
        )}
      />
      {label && <span>{inWishlist ? label.added : label.add}</span>}
    </button>
  );
}
