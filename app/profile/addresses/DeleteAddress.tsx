"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, LoaderCircle, Trash2, X } from "lucide-react";
import toast from "react-hot-toast";
import { deleteAddress } from "@/services/actions/address.actions";

interface IProps {
  addressId: string;
  name: string;
}

// 🗑 → "Delete? ✓ ✕" right in the card, so one stray click can't delete anything
const DeleteAddress = ({ addressId, name }: IProps) => {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Escape cancels the question
  useEffect(() => {
    if (!confirming) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setConfirming(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirming]);

  async function handleDelete() {
    setIsDeleting(true);
    const toastId = toast.loading("Deleting...");
    const result = await deleteAddress(addressId);

    if (result.ok) {
      toast.success(`"${name}" deleted`, { id: toastId, icon: "🗑️" });
      router.refresh(); // the card disappears from the list
    } else {
      toast.error(result.message ?? "Could not delete the address", {
        id: toastId,
      });
      setIsDeleting(false);
      setConfirming(false);
    }
  }

  if (!confirming)
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        title="Delete"
        aria-label={`Delete ${name} address`}
        className="flex size-9 shrink-0 items-center justify-center rounded-xl text-gray-400 transition-all hover:bg-red-50 hover:text-red-500 motion-safe:hover:rotate-6"
      >
        <Trash2 className="size-4" aria-hidden="true" />
      </button>
    );

  return (
    <div
      role="group"
      aria-label={`Delete ${name} address?`}
      className="flex shrink-0 items-center gap-1 rounded-xl bg-red-50 py-1 ps-3 pe-1 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-2"
    >
      <span className="text-xs font-semibold text-red-600">Delete?</span>
      <button
        type="button"
        onClick={handleDelete}
        disabled={isDeleting}
        autoFocus
        aria-label="Yes, delete"
        className="flex size-7 items-center justify-center rounded-lg bg-red-500 text-white transition-colors hover:bg-red-600 disabled:opacity-60"
      >
        {isDeleting ? (
          <LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" />
        ) : (
          <Check className="size-3.5" aria-hidden="true" />
        )}
      </button>
      <button
        type="button"
        onClick={() => setConfirming(false)}
        disabled={isDeleting}
        aria-label="Cancel"
        className="flex size-7 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-white disabled:opacity-60"
      >
        <X className="size-3.5" aria-hidden="true" />
      </button>
    </div>
  );
};

export default DeleteAddress;
