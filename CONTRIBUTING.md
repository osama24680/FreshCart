# Contributing to Vendora

Thanks for wanting to help! This guide covers how to set up the project, the rules the code
follows and how to send a change.

## 1. Set up

1. Fork the repository and clone your fork.
2. Install the dependencies: `npm install`
3. Create `.env.local` (see the README) and run `npm run dev`.

> Don't create real accounts or place real orders on the Route API while testing. Use test data only.

## 2. Branches

Start every change on its own branch from `main`:

| Prefix | For | Example |
| --- | --- | --- |
| `feature/` | New features | `feature/order-tracking` |
| `fix/` | Bug fixes | `fix/cart-total-rounding` |
| `design/` | Visual-only changes | `design/footer-spacing` |
| `docs/` | Documentation | `docs/readme-setup` |

## 3. Code rules

### General

- **TypeScript everywhere.** Shared types go in `types/index.ts` and interfaces go in `interfaces/`.
- **Server components by default.** Add `"use client"` only for small interactive pieces (buttons, forms, menus).
- Anything that reads `params`, `searchParams`, `cookies()` or the session must sit inside `<Suspense>`.
- **Reads** go in `services/*.service.ts`. An internal `fetchX` uses `"use cache"` and throws on errors. An exported `getX` wraps it and returns a safe fallback.
- **Writes** go in `services/actions/*.actions.ts` as server actions that return `{ ok, message }`.
- Forms use react-hook-form + zod + the shadcn `Field` components. Put the schema next to the page.

### Design system (please keep the identity consistent)

- **Tailwind CSS v4 only.** No SCSS and no inline style objects (except dynamic values).
- **Colors:** use the tokens, never raw hex values in components.
  - `primary-*` = coral (actions, highlights)
  - `gray-*` = ink (text, surfaces, dark sections)
  - `iris-*` = secondary accent
- **Fonts:** headings use Sora automatically. Use `font-heading` for prices and other display text.
- **Shapes:** buttons `rounded-xl`, cards `rounded-3xl`, image areas `rounded-2xl`. Use `shadow-soft` or `shadow-lift`, not `shadow-xl`.
- **Layout:** wrap page content in `container` (it already has the gutters, so don't add `px-4`). Inner-page headers use the `page-hero` class.
- **Icons:** [Lucide](https://lucide.dev) only. Keep the default stroke, and pick shopping, fashion or tech icons (no food icons).
- **Motion:** every UI piece gets a small creative touch (hover, motion, depth), always behind `motion-safe:`.
- `cn` does **not** merge conflicting classes. To override a shadcn class, use the `!` suffix (for example `basis-1/2!`).
- Reuse the shared components before you write new ones: `Logo`, `ProductCard`, `SectionHeading`, `NoItems`, `Pagination`, `Loading`, `Reveal`.

## 4. Before you open a pull request

Run these and make sure they pass with no errors:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Then check your change in the browser on a phone width (375px) and a desktop width (1440px).

## 5. Commits

Write short commit messages in the imperative mood, starting with a type:

```text
feat: add order tracking page
fix: keep cart total in sync after removing an item
design: tighten footer spacing on mobile
docs: explain the .env.local setup
```

## 6. Pull requests

- Keep each pull request focused on one thing.
- Describe **what** changed and **why**. For visual changes, add before and after screenshots.
- Link the issue it closes, if there is one (for example `Closes #12`).

## 7. Reporting bugs and ideas

Open an issue with:

- What you expected and what happened
- Steps to reproduce it
- A screenshot, plus your browser and device

## Contributors

Everyone who contributes is listed in the [README](README.md#contributors). Thank you! 🧡
