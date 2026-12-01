import { getCartItems } from "@/services/actions/cart.actions";
import { getApiToken } from "../utilities";

// The small green number on the Navbar cart (same idea as WishlistCount).
// Rendered inside <Suspense> so the rest of the Navbar doesn't wait for it.
const CartCount = async () => {
  // Signed out: no badge, and no request to the API
  if (!(await getApiToken())) return null;

  let count = 0;
  try {
    const { data, ok } = await getCartItems();
    if (ok) count = data?.numOfCartItems ?? 0;
  } catch {
    return null; // a failed request just hides the badge
  }
  if (!count) return null;

  return (
    <span
      aria-hidden="true"
      className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-500 px-1 text-[11px] leading-none font-bold text-white ring-2 ring-white motion-safe:animate-pop"
    >
      {count > 99 ? "99+" : count}
    </span>
  );
};

export default CartCount;
