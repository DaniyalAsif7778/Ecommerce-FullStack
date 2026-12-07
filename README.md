# Exclusive — E-commerce Storefront

A responsive storefront concept for **Exclusive**, built to explore the complete shopping journey—from discovering products to reviewing an order. The interface follows the [Exclusive e-commerce Figma design](https://www.figma.com/design/m9XZfJFmG6GNkNsRSuatyH/Full-E-Commerce-Website-UI-UX-Design--Community-?node-id=61-343) and extends its visual system to supporting pages that do not have dedicated design frames.

This project is a front-end prototype. It uses sample catalog data and local UI state; it is not connected to a production catalog, customer account service, payment processor, or order system.

## Project highlights

- **A full storefront journey:** homepage, product discovery, product details, wishlist, cart, checkout, account, sign-in, and registration screens.
- **Figma-led interface:** shared typography, colors, centered page widths, spacing, product cards, and locally stored design assets.
- **Responsive layouts:** the shared storefront and individual screens adapt from small viewports to desktop.
- **Interactive prototype behavior:** product search and filters, add/remove cart items, quantity changes, wishlist toggles, and form feedback help demonstrate the experience.
- **Clear code structure:** route entry points, page compositions, reusable components, sample data, state, and design assets have separate homes.

## Screens and routes

| Route                      | Experience                                                                                         |
| -------------------------- | -------------------------------------------------------------------------------------------------- |
| `/`                        | Storefront homepage with hero, promotions, categories, product collections, and service highlights |
| `/explore`                 | Searchable and filterable product catalog                                                          |
| `/product/[slug]`          | Product gallery, product information, purchase controls, and related items                         |
| `/wishlist`                | Saved products and cart actions                                                                    |
| `/cart`                    | Cart line items, quantity controls, and order summary                                              |
| `/checkout`                | Billing form and payment-method preview                                                            |
| `/account`                 | Editable profile preview                                                                           |
| `/login`, `/signup`        | Sign-in and registration form previews                                                             |
| `/about`, `/contact`       | Store story, team, service highlights, and contact form preview                                    |
| `/faq`                     | Expandable help topics                                                                             |
| `/privacy`, `/terms`       | Informational policy pages                                                                         |
| Not found and error states | Branded 404 and route recovery screens                                                             |

The FAQ, policy, Explore, loading, and runtime-error screens extend the design language where the Figma file has no dedicated page frame. See [the project guide](docs/PROJECT_GUIDE.md) for the complete route map, architecture notes, data flow, and instructions for extending the project.

## How the prototype behaves

- Product and category content is maintained locally in `src/data/`.
- Cart and wishlist interactions use a client-side Zustand store in `src/store/storefront-store.ts`. There is no backend synchronization or durable account data.
- Search and category filters operate on the local catalog.
- Forms provide in-page preview feedback. They do not create accounts, send messages, subscribe email addresses, charge payment methods, or place orders.
- Product, icon, and promotional artwork is stored under `public/assets/figma/` and referenced through `src/lib/figma-assets.ts`.

## Technology

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Zustand for prototype cart and wishlist state
- Radix UI Slot, class-variance-authority, and Lucide icons

## Project map

```text
src/
  app/          Route files, root layout, global styles, and loading/error states
  components/   Shared storefront shell, navigation, product card, and UI primitives
  data/         Product catalog, categories, demo state, and informational content
  hooks/        Reusable client interaction hooks
  lib/          Asset map, cart helpers, and shared utilities
  sections/     Homepage sections and composed route screens
  store/        Client-side cart and wishlist state
  types/        Shared TypeScript data and state shapes
public/
  assets/figma/ Local images and SVG assets used by the interface
docs/
  PROJECT_GUIDE.md  Detailed setup, architecture, and contribution guide
```

Route files in `src/app/` should stay focused on routing and metadata. Build page compositions in `src/sections/`, shared interface pieces in `src/components/`, and reusable controls in `src/components/ui/`. Keep sample content and behavior in the existing `src/data/` and `src/store/` modules rather than duplicating it in route components.

## Run locally

Requirements: Node.js compatible with the installed Next.js version and npm.

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000). Use `Ctrl+C` in the server terminal to stop the development server.

## Project commands

| Command                | Purpose                               |
| ---------------------- | ------------------------------------- |
| `npm run dev`          | Start the development server          |
| `npm run build`        | Create a production build             |
| `npm run start`        | Serve the production build            |
| `npm run lint`         | Check the code with ESLint            |
| `npm run typecheck`    | Run TypeScript without emitting files |
| `npm run format`       | Format project files with Prettier    |
| `npm run format:check` | Check Prettier formatting             |

## Working with the design

Use the shared storefront shell and existing UI primitives to keep the experience consistent across routes. Prefer the named entries in `src/lib/figma-assets.ts` for design imagery and icons. Some design controls combine multiple assets—for example, the product-card quick-view button uses a circular background with a separate eye glyph. Preserve descriptive image alternatives and accessible names on icon-only actions.

The installed Next.js release has project-specific agent guidance in `AGENTS.md`. When changing Next.js conventions or APIs, follow that file and consult the matching guide under `node_modules/next/dist/docs/`.

## Further documentation

Start with [docs/PROJECT_GUIDE.md](docs/PROJECT_GUIDE.md) for detailed setup, a complete route and source map, product and category data instructions, state behavior, design conventions, and guidance for adding screens or components.
