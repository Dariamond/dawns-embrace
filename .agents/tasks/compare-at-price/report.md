# Compare-at (old) price

## Changed
- prisma: `Product.compareAtPriceKobo Int?` + migration `20261210155150_add_compare_at_price` (additive, nullable; applied).
- `src/lib/validation.ts`: create accepts optional positive int, must exceed `priceKobo`; update accepts positive int or null.
- `src/app/api/products/route.ts`, `[id]/route.ts`: persist the field; PATCH checks old price > effective price (patched or existing) and rejects with "Old price must be higher than the current price." Role gates untouched.
- Admin: "Old price (₦)" in product-form and in the product-row edit mode (blank sends null); row shows old price struck through above the price. Products page passes the field.
- Storefront: `discountPercent` in `src/lib/money.ts`; product card (badge top-right, compact wrapping price row) and product detail page show struck-through old price, current price, and "-N%" badge only when old > current.
- Cart/checkout/orders unchanged.

## Verified
- `prisma validate`, `prisma generate`, migration applied (migrate dev reported in sync).
- `tsc --noEmit` exit 0; `next lint`: No ESLint warnings or errors; clean `npm run build` succeeded.
- DB round trip: 5 products before and after; set compareAtPriceKobo on one product, read back, reset to NULL.

## Not verified (eyeball in browser)
- Visual rendering of the card, detail page and admin row/form on mobile and desktop.
- Admin create/edit end to end through the UI and the API validation errors (not exercised over HTTP).
