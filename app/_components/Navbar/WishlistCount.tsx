import { getWishlistIds } from "@/services/actions/wishlist.actions";

// The small red number on the Navbar heart.
// Server component: it reads the session cookie, so the Navbar renders it
// inside <Suspense> and the rest of the Navbar doesn't wait for it.
const WishlistCount = async () => {
  const count = (await getWishlistIds()).length;
  if (!count) return null; // signed out or empty → no badge

  return (
    <span
      aria-hidden="true"
      className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-500 px-1 text-[11px] leading-none font-bold text-white ring-2 ring-white motion-safe:animate-pop"
    >
      {count > 99 ? "99+" : count}
    </span>
  );
};

export default WishlistCount;
