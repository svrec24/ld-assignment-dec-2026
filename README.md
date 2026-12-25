# Rich Product Listing Page

A responsive product listing page built with Next.js, React, and TypeScript. It uses the [Fake Store API](https://fakestoreapi.com/products) and TanStack Query to demonstrate product filtering and progressive loading.

## Implemented Features

- Responsive product grid:
  - 1 column on mobile
  - 3 columns on medium screens
  - 4 columns on large screens
- Reusable `ProductCard` tiles showing the product image, title, price, customer rating, and Add to Cart button
- Functional category filtering that updates the grid without a page refresh
- Infinite scrolling with an `IntersectionObserver` sentinel
- Progressive loading in pages of 8 products
- Duplicate prevention and an end condition based on the total number of available products
- Rich product grid support:
  - Locally configured component type and insertion row
  - Full-width promotional banner after row 2
  - Changing `richContentConfig.afterRows` or `richContentConfig.type` controls rich content placement
- Loading state, error state with retry, empty-results state, and next-page loading feedback
- HTTP error handling for unsuccessful Fake Store API responses
- Remote image configuration for `fakestoreapi.com`

## Architecture

- `app/page.tsx` is the route entry point.
- `app/components/ProductListingPage.tsx` coordinates filtering and infinite-query state.
- `app/components/RichProductGrid.tsx` maps product data to cards and resolves rich content types through a small configuration-driven component switch.
- `app/components/ProductCard.tsx` renders reusable product tiles.
- `app/components/PromotionalBanner.tsx` is the rich content component.
- `app/lib/products.ts` contains the product type and API fetch function.
- `app/providers.tsx` provides the TanStack Query client.

To add another rich content type, add its identifier to `RichContentType`, render it in `RichContent`, and register the new component in `richContentConfig`.

## Local Setup

Requirements:

- Node.js 20 or newer
- npm

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run lint
npm run build
```

## AI Tooling

This implementation was developed with GitHub Copilot SDK in VS Code. AI-assisted work was used for component creation, React/TanStack Query implementation, TypeScript and JSX fixes, styling, documentation, linting, and build validation.

## Known Limitations

- Category filtering applies to products loaded so far; additional categories may appear as infinite pages are loaded.
- Clearing the category filter requires selecting "All Categories" in the select control.
- The Add to Cart button is intentionally visual only; no cart behavior is required.
- Rich content uses a local JavaScript configuration rather than a CMS or external configuration source.
- Rich component placement uses CSS grid row positioning and should be adjusted if product card column counts or row geometry change substantially.
- The submission video and accessible video link are not stored in this repository.
