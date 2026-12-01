"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { removeFromWishlist } from "@/services/actions/wishlist.actions";

interface IProps {
  itemId: string;
  title: string;
}

const RemoveFromWishlist = ({ itemId, title }: IProps) => {
  const router = useRouter();
  const [isRemoving, setIsRemoving] = useState(false);

  async function handleRemove() {
    setIsRemoving(true);
    const toastId = toast.loading("Removing...");
    const result = await removeFromWishlist(itemId);

    if (result.ok) {
      toast.success("Removed from your wishlist", { id: toastId, icon: "💔" });
      // Re-render the server parts: the list and the Navbar count
      router.refresh();
    } else {
      toast.error(result.message ?? "Something went wrong", { id: toastId });
      setIsRemoving(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleRemove}
      disabled={isRemoving}
      title="Remove"
      aria-label={`Remove ${title} from wishlist`}
      className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isRemoving ? (
        <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        <Trash2 className="size-4" aria-hidden="true" />
      )}
    </button>
  );
};

export default RemoveFromWishlist;
