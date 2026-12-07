# Project guide

This guide explains how the Exclusive storefront is organized and how to change it without needing the original implementation context.

## What this project does

The app is a responsive storefront prototype based on the [Exclusive ecommerce Figma design](https://www.figma.com/design/m9XZfJFmG6GNkNsRSuatyH/Full-E-Commerce-Website-UI-UX-Design--Community-?node-id=61-343). It demonstrates product browsing, product detail layouts, and common shopping/account screens. It does not connect to a database, payment processor, email service, or authentication provider.

The product catalog is sample content. Form submissions only update the local preview UI. Cart and wishlist state lives in the browser session and resets after a page refresh.

## Set up and run

Requirements: Node.js and npm. The installed app uses Next.js `16.5.0`, React `19.3.1`, TypeScript, and Tailwind CSS `4.3.3`.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). Stop the server with `Ctrl+C` in the terminal that started it.

Available project scripts:

- `npm run dev` starts the local development server.
- `npm run build` creates a production build.
- `npm run start` serves a completed production build.
- `npm run lint` runs ESLint.
- `npm run typecheck` runs TypeScript without emitting files.
- `npm run format:check` checks Prettier formatting.
- `npm run format` formats project files.

## Routes

The route entry files are intentionally small. Most route content lives in a component under `src/sections/`.

- `/` — homepage: hero, flash sales, categories, best sellers, promotion, product list, and benefits.
- `/explore` — searchable product list with category filters. This screen is an extension of the Figma design and follows its product grid and shared shell.
- `/product/[slug]` — product detail and related products. The `slug` is the product `id` from `src/data/products.ts`.
- `/wishlist` — saved products and move-to-cart action.
- `/cart` — quantity editing, line removal, and cart summary.
- `/checkout` — billing and payment preview; submitting it does not place an order.
- `/account` — editable profile preview.
- `/login` and `/signup` — local account form previews.
- `/about` and `/contact` — store information and contact form preview.
- `/faq` — expandable answers from `src/data/info-pages.ts`.
- `/privacy` and `/terms` — prototype policy pages using the shared information page layout.
- `not-found.tsx` — branded 404 page for unknown routes and product IDs.
- `error.tsx` — branded recovery screen for route-level errors.
- `loading.tsx` — loading skeleton for route transitions.

The Figma file includes the homepage, product detail, cart, checkout, account, wishlist, login, signup, about, contact, and 404 screens. Explore, FAQ, privacy, terms, loading, and runtime-error screens do not have dedicated frames in that file; they use the same header/footer, color system, typography, spacing, and reusable components.

## How a page is assembled

1. Next.js resolves a file under `src/app/` for the route.
2. The route imports its page component from `src/sections/` (or renders the page directly for simple information routes).
3. Shared pages use `StorefrontLayout`, which provides the common header, centered content area, and footer.
4. Repeated product content uses `ProductCard`, `ProductPrice`, and `ProductRating`.
5. Images and icons use named paths from `src/lib/figma-assets.ts`, with the actual files kept in `public/assets/figma/`.

Keep route files focused on route concerns such as reading URL parameters or selecting data. Put reusable UI in `src/components/`, and page composition in `src/sections/`.

## Source map

- `src/app/` — Next.js App Router pages, root layout, metadata, global CSS, and loading/error states.
- `src/components/` — shared storefront header/navigation/footer, product cards, galleries, purchase controls, breadcrumbs, and section controls.
- `src/components/ui/` — shared buttons, inputs, form fields, badges, cards, separators, skeletons, prices, and ratings.
- `src/sections/` — homepage sections and route-level screens.
- `src/data/` — products, category labels/filtering, initial store data, and FAQ/legal copy.
- `src/hooks/` — reusable interaction hooks, including the carousel window helper.
- `src/lib/` — `cn()` and currency helpers, cart selectors, and the Figma asset map.
- `src/store/` — Zustand cart and wishlist state.
- `src/types/` — product, content, and storefront state types.
- `public/assets/figma/` — local static assets used by the storefront. Do not put temporary Figma URLs in JSX.
- `docs/` — project documentation.

The `@/` import prefix points to `src/` (configured in `tsconfig.json`).

## Design and styling

The global design tokens are in `src/app/globals.css`: colors, typography, radii, and the `73.125rem` storefront maximum width. Tailwind CSS 4 utilities consume those tokens. Shared button, input, badge, and form styles live in `src/components/ui/`.

When matching a Figma screen:

- Reuse an existing local asset and component when it matches the design.
- Keep Figma assets at their intended dimensions. Some icons are layered: for example, the product-card quick-view control is a white circle plus a separate eye glyph.
- Prefer updating a shared component when the same element appears in several routes.
- Keep the mobile layout usable when matching desktop measurements.
- The repository's `AGENTS.md` says this Next.js version differs from older releases. Read the relevant guide in `node_modules/next/dist/docs/` before changing framework APIs or conventions.

## Product and category data

`src/data/products.ts` exports the sample products plus derived collections for flash sales, best sellers, and Explore. Each product has an `id`, display name, numeric price, one or more images with alt text, and optional category, rating, review count, comparison price, and badge. The product detail route looks products up by `id`.

To add a product:

1. Add the product object to `src/data/products.ts` and give it a unique URL-safe `id`.
2. Add or select a local image path in `src/lib/figma-assets.ts`; place the image under `public/assets/` and provide useful alt text.
3. Confirm its category is recognized by `src/data/categories.ts` if it should appear in filters.
4. The Explore page, product cards, cart, and generated product routes all use the shared catalog, so they pick it up automatically.

## Cart and wishlist behavior

`src/store/storefront-store.ts` creates a Zustand store. Cart quantities are keyed by product ID; the header's `cartCount` is the number of distinct product lines. Wishlist state is an array of product IDs. `src/data/storefront-seed.ts` provides the initial demo state.

`src/lib/cart.ts` turns store data into product lines and calculates totals. Keep those calculations there rather than duplicating them in page components. Adding persistence or a remote API would be a separate integration; the current store intentionally stays in memory.

## Forms and prototype boundaries

Account, contact, newsletter, coupon, and checkout forms are presentation-only. Their success messages describe the preview state and do not send information. Payment controls only change the selected visual option. Do not describe these as working production checkout or authentication.

## Adding a route or component

For a new route, create `src/app/<route>/page.tsx`, then compose its UI in `src/sections/` if it needs more than a simple wrapper. Use `StorefrontLayout` unless the route has a deliberate full-bleed layout. Reuse `src/components/ui/` for controls and the shared product components for catalog content.

Use semantic headings, labels, useful image alt text, and accessible names for icon-only controls. For icon links in product cards, keep the link target and accessible label tied to the same product ID.

## Verification before handing off

Run the relevant checks after code changes:

```bash
npm run format:check
npm run lint
npm run typecheck
npm run build
```

For visual work, also open the affected route in the local development server and check the target viewport against its Figma frame. A successful TypeScript or build check does not prove visual alignment.
