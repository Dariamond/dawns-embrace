import Link from "next/link";
import { notFound } from "next/navigation";

import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductGallery } from "@/components/product-gallery";
import { discountPercent, formatKobo } from "@/lib/money";
import { getProduct } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product || !product.isActive) {
    notFound();
  }

  const outOfStock = product.stock <= 0;
  const oldPriceKobo = product.compareAtPriceKobo;
  const hasDiscount = oldPriceKobo !== null && oldPriceKobo > product.priceKobo;

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Link
        href="/shop"
        className="text-sm font-medium text-persian-blue hover:underline"
      >
        ← Back to shop
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
        <ProductGallery
          mainImageUrl={product.imageUrl}
          name={product.name}
          images={product.images}
        />

        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-gulf-blue">{product.name}</h1>
          <p className="mt-2 text-sm text-gray-600">{product.dialColor} dial</p>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-2xl font-bold text-persian-blue">
              {formatKobo(product.priceKobo)}
            </p>
            {hasDiscount && (
              <>
                <p className="text-base text-gray-400 line-through">
                  {formatKobo(oldPriceKobo)}
                </p>
                <span className="rounded-full bg-red-600 px-2.5 py-0.5 text-xs font-bold text-brand-white">
                  -{discountPercent(oldPriceKobo, product.priceKobo)}%
                </span>
              </>
            )}
          </div>

          <p className="mt-6 whitespace-pre-line text-gray-700">
            {product.description}
          </p>

          <p className="mt-6 text-sm font-medium">
            {outOfStock ? (
              <span className="text-red-600">Out of stock</span>
            ) : (
              <span className="text-green-700">
                In stock ({product.stock} available)
              </span>
            )}
          </p>

          <div className="mt-6 max-w-xs">
            <AddToCartButton
              product={{
                id: product.id,
                name: product.name,
                priceKobo: product.priceKobo,
                imageUrl: product.imageUrl,
                stock: product.stock,
              }}
            />
          </div>
        </div>
      </div>

      <section className="mt-10 rounded-xl bg-brand-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gulf-blue">Specifications</h2>
        <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
          {[
            ["Case", "Stainless Steel"],
            ["Case material", "Alloy"],
            ["Clasp type", "Butterfly Clasp"],
            ["Case size", "40mm"],
            ["Case thickness", "10mm"],
            ["Movement", "Quartz Movement"],
            ["Glass type", "Sapphire Crystal"],
            ["Water resistance", "3 BAR"],
            ["Dial color", product.dialColor],
            ["Weight", "130g"],
            ["Strap", "Silver Steel"],
            ["Strap width", "22mm"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between gap-4 border-b border-gray-100 py-2 text-sm"
            >
              <dt className="text-gray-500">{label}</dt>
              <dd className="font-medium text-gray-800">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-6 rounded-xl bg-brand-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gulf-blue">
          Shipping &amp; Delivery
        </h2>
        <ul className="mt-4 space-y-2 text-sm text-gray-700">
          <li>Delivery time depends on your location.</li>
          <li>
            <span className="font-medium">Akure:</span> within 24 hours.
          </li>
          <li>
            <span className="font-medium">Rest of Nigeria:</span> 2-3 business
            days.
          </li>
          <li>
            All orders are processed immediately once payment is confirmed.
          </li>
        </ul>
      </section>
    </main>
  );
}
