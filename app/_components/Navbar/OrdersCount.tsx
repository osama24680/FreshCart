import { getUserOrders } from "@/services/actions/order.actions";

// The small blue number on the My Orders icon: how many orders the user has.
// Rendered inside <Suspense> like WishlistCount and CartCount.
const OrdersCount = async () => {
  const count = (await getUserOrders()).length; // [] when signed out
  if (!count) return null;

  return (
    <span
      aria-hidden="true"
      className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-iris-500 px-1 text-[11px] leading-none font-bold text-white ring-2 ring-white motion-safe:animate-pop"
    >
      {count > 99 ? "99+" : count}
    </span>
  );
};

export default OrdersCount;
