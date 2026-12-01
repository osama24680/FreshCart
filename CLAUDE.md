@AGENTS.md

# FreshCart

Vendora: a multi-category e-commerce store (started as a clone of the FreshCart Figma design), built on the Route e-commerce API.

## Working with the user

- Reply in **Egyptian Arabic**. The user is a junior front-end developer: explain simply, with small examples.
- If the user asks "what's the problem" or "explain", **explain only**, don't edit. If they say "write the code here", give it in chat, not in files.
- **Never commit** unless asked. No Claude/AI attribution in commits.
- Every UI piece gets a **creative touch** (motion, hover, depth) beyond the plain design, always with `motion-safe:`.
- Keep token use low: prefer `npx tsc --noEmit` + `npx eslint <files>` over browser checks for small changes. Use the Edit tool for multi-line edits, not perl/sed regex (it has broken brackets before).
- Never submit real credentials or create accounts on the external API while testing.

## Design

- Figma (read-only): file `HbY7MNOm7YZEPHGT9GLJ6d`, page node `12:2477`. Frames exist for home, product details, auth pages, cart, checkout, orders, search, wishlist, profile, brands, categories, products, forgot/reset password.
- Rebranded to **Vendora** ("Ink & Coral"): the Figma is now only a layout reference. Tokens in `app/globals.css`: `primary-*` = coral, `gray-*` re-mapped to ink, `iris-*` accent, `shadow-soft`/`shadow-lift`, fonts Sora (headings) + Inter (body). `container` is the page grid (84rem, fluid gutters); inner-page headers use `.page-hero`. Logo = `app/_components/Logo/Logo.tsx`. Keep shopping/fashion/tech icons (no food).
- Tailwind v4 only (no SCSS). Keyframes `float`, `progress`, `grow`, `pop`, `marquee` in `app/globals.css`.
- `cn` comes from the `cn` package and does **not** merge conflicting classes: override a shadcn class with `!` (e.g. `basis-1/2!`).
- Reusable pieces: `ProductCard`, `NoItems` (empty states), `Pagination`, `Loading`, `SectionHeading`, `Reveal`, `AppToaster`.

## Stack

- Next.js 16.4.6 App Router, `cacheComponents: true`, `partialPrefetching: true`. `proxy.ts` replaces middleware.
- Anything reading `params`, `searchParams`, `cookies()` or the session must sit inside `<Suspense>`.
- Server components by default; small client components only for interaction (buttons, forms, menus).
- NextAuth v4 (credentials providers `login` and `register`). Secret env var: `Next_AUTH_SECRET` (in `.env.local`, with `NEXTAUTH_URL`).
- Forms: react-hook-form + zod + shadcn `Field`. Use the `add-form` skill. Schemas sit next to the page; types go in `types/index.ts`.

## Data layer

- API base URL: `baseURL` in `services/constants.ts` (`https://ecommerce.routemisr.com`).
- `services/*.service.ts`: reads. Naming: `fetchX` = internal, `"use cache"` + `cacheLife`, throws on failure; `getX` = exported, wraps `fetchX` in try/catch with a safe fallback (so failures aren't cached).
- `services/actions/*.actions.ts`: `"use server"` actions (cart, wishlist, order, address, user, auth). They return `{ ok, message }`.
- Token: `getApiToken()` / `getUserId()` in `app/_components/utilities.ts` (they call `await connection()` first).
- After a mutation: `router.refresh()`. After login/signup/logout/password change: full reload with `navigateWithToast()` (`app/_components/AppToaster/flashToast.ts`), because the Navbar (in the layout) must redraw.
- Navbar counts (`WishlistCount`, `CartCount`, `OrdersCount`) are server components in `<Suspense>`; `MobileMenu` (client) receives them as props.
- Protected routes: add to **both** `protectedRoutes` and `matcher` in `proxy.ts`.
- Product filters live in the URL (`app/products/filters.ts`); options shown come from `getCatalog()` + `app/products/facets.ts`.

## Route API gotchas

- `keyword` search does not work (always 0 results). Filters that work: `category[in]`, `brand[in]`, `price[gte]`/`price[lte]`, `sort`, `page`, `limit` (max 50 per page).
- Price filter and sort use the **original** `price`, not `priceAfterDiscount`.
- Some products have `priceAfterDiscount: 0` (= no discount). Every product fetch passes through `cleanPrice()` (`services/cleanPrice.ts`), which drops a sale price that isn't above 0 and below `price`.
- Cart: `PUT /cart/:id` with body `{ count }` only works for a product already in the cart.
- Addresses have no edit endpoint (delete + add).
- Stripe checkout returns the user to `NEXTAUTH_URL` + `/allorders`.

## Feature notes

- `/products` filters, searches (`?q=`), sorts and paginates in code over the cached `fetchAllProducts()`, using the sale price (`priceAfterDiscount ?? price`). `?view=list` switches to `ProductListItem`.
- `ProductCard` / `ProductListItem` take `inWishlist`: the page fetches `getWishlistIds()` and passes it.
- Client state shared across the app uses Context in `Providers.tsx`: `CompareProvider` (up to 4 items in localStorage, `useCompare()`) and `CartDrawerProvider` (`useCartDrawer().open(id)` after add to cart). `toCompareItem` lives in the plain `compareItem.ts` so server components can call it.
- Errors: `app/error.tsx` (inside the layout) and `app/global-error.tsx`. In Next 16 the prop is `retry` (not `reset`) and `error` is `unknown`.
- SEO: shared helpers in `app/seo.ts`. A page's `openGraph` replaces the layout's, so spread `baseOpenGraph`. Pages for one user spread `privatePage` (noindex). Default share image: `app/opengraph-image.tsx`; product pages use the product photo.
