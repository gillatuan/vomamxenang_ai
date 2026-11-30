# Project Context

## Business and product
- Business: sell forklift tires and rims (new and used), including solid and pneumatic tires, and provide forklift tire pressing/replacement service.
- Public website: https://vomamxenang.com/
- Primary customer channels: Zalo, phone and website.
- Product examples include forklift tire/rim sizes such as 6.50-10, 600-9, 3.25-15 and 18x7-8. Always use actual catalog/schema data rather than treating examples as a complete SKU list.
- Business workflows include product catalog, inventory by warehouse/location, B2B/customer pricing, quote leads, sales quotes, orders/payments, content/SEO and service case studies.

## Customer-facing scope
- Catalog for forklift tires and rims, product detail pages, search/filter/sort/pagination and category navigation.
- Service information for tire pressing/replacement.
- Case studies grounded in actual work (before/after photos, tire size, forklift/service type and area).
- Quote CTA and lead capture for products requiring price confirmation.
- Blog/content, product editorial content, local SEO, store information/Google Maps and conversion events.
- Product descriptions should be unique, accurate, natural sales language, managed through admin fields, and not copied from other websites.

## Pricing and checkout rules
- A product may have a fixed selling price, a min/max price range, or require a quote.
- Flexible ranges reflect tread height, condition/quality and actual inspection. A quote-range product must not be treated as eligible for direct checkout.
- VAT handling must follow the product's actual data/tags and the business's current policy; do not invent VAT-inclusive totals or invoice promises.
- Check the current pricing helper, API DTOs, backend validation and checkout flow before changing any pricing behavior.

## Inventory and operations
- Inventory is warehouse/location-aware. Preserve StockLocation/Location relationships, transaction history, confirmation state, atomic updates, concurrency behavior and rollback semantics.
- Do not infer available stock from a single Product quantity field. Inspect current Prisma models and inventory services.
- Warehouse cleanup/relocation content is a continuing narrative series based on user-supplied photos/videos. Each article should connect naturally to previous days, focus on that day's new progress, avoid repeated phrasing, and never invent details not supported by the media.

## Technology
- Monorepo with `frontend/` and `backend/`.
- Frontend: Next.js 14 App Router, React 18, TypeScript, Material UI, Zustand and Axios.
- Backend: NestJS 10, TypeScript, Prisma 5 and PostgreSQL; JWT authentication, Stripe integration and Pino logging.
- Backend API uses URI versioning under `/api/v1`.
- Image upload integrates Vercel Blob.
- Production CI/CD workflow targets Vercel. Do not assume a specific Vercel project/team or active database connection without verifying access and current configuration.
- Node versions differ by source: `.nvmrc` says 18.17.0, while current PR/production workflows use Node 20 for frontend and Node 22 for backend. Verify before changing runtime configuration.

## Authoritative project sources
- `backend/prisma/schema.prisma` and `backend/prisma/migrations/`: current data model and migration history.
- `backend/src/` and `frontend/src/`: executable application behavior.
- `backend/package.json` and `frontend/package.json`: available scripts/dependencies.
- `.github/workflows/`: actual CI/CD and production gates.
- `.ai/AGENTS.md`, `.ai/ARCHITECTURE.md`, `.ai/rules/`: engineering contract and boundaries.
- `docs/production-deploy-safety.md` and GitHub issue #159: production release safety context.

## Current release caution (volatile)
As recorded by the production audit in issue #159 on 2026-11-27, the price-range release was blocked pending production DB identity proof, durable encrypted backup/decrypt/restore evidence, and review of 12 unrecorded historical migrations. The price-range deploy gate requires the `Product.priceMin` / `Product.priceMax` columns and `Product_price_range_valid` constraint. This is a dated snapshot, not a live status; read issue #159 and current workflow runs before acting. Never bypass the gate or mutate production without explicit human approval.

## Delivery
- PR integration and production CI are defined in `.github/workflows/`.
- Production deployment runs only from `main` after verification and protected gates.
- Use task branches and PRs; never push directly to `main`.
- Humans approve merge, production migrations/seeds, secrets, destructive DB actions and production release.
- Do not assume AWS or Heroku is active; executable workflows/configuration take precedence over legacy docs.

## Definition of done
Acceptance criteria satisfied; relevant tests pass; lint/typecheck/build pass where applicable; review findings resolved; migration/deployment/rollback risk documented; PR created; human approves merge/release.
