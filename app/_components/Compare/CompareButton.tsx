"use client";
import Link from "next/link";
import { GitCompareArrows } from "lucide-react";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";
import { useCompare } from "./CompareContext";
import { MAX_COMPARE, type ICompareItem } from "./compareItem";

interface IProps {
  item: ICompareItem;
  className?: string;
}

// The ⇄ button on product cards: adds/removes the product from the compare list
const CompareButton = ({ item, className }: IProps) => {
  const { has, toggle } = useCompare();
  const active = has(item._id);

  function handleClick() {
    const result = toggle(item);
    if (result === "full")
      toast.error(
        (t) => (
          <span>
            You can compare up to {MAX_COMPARE} products.{" "}
            <Link
              href="/compare"
              onClick={() => toast.dismiss(t.id)}
              className="font-semibold text-primary-600 underline"
            >
              Open compare
            </Link>
          </span>
        ),
        { id: "compare-full" },
      );
    else if (result === "added")
      toast.success("Added to compare", { id: "compare", icon: "⇄" });
    else toast("Removed from compare", { id: "compare", icon: "↩️" });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      title={active ? "Remove from compare" : "Compare"}
      aria-label={`${active ? "Remove" : "Add"} ${item.title} ${active ? "from" : "to"} compare`}
      aria-pressed={active}
      className={cn(
        className,
        // `!` wins over the card's own white/gray classes
        active && "bg-primary-600! text-white! hover:text-white!",
      )}
    >
      <GitCompareArrows
        className={cn(
          "size-4 transition-transform duration-300",
          active && "motion-safe:rotate-180",
        )}
      />
    </button>
  );
};

export default CompareButton;
