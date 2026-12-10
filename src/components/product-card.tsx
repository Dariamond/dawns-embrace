import Image from "next/image";
import Link from "next/link";

import { AddToCartButton } from "@/components/add-to-cart-button";
import { discountPercent, formatKobo } from "@/lib/money";
import type { Product } from "@/generated/prisma";

/** Storefront product card: image, name, dial color, price, add-to-cart. */
export function ProductCard({ product }: { product: Product }) {
  const outOfStock = product.stock <= 0;
  const hasDiscount =
    product.compareAtPriceKobo !== null &&
    product.compareAtPriceKobo > product.priceKobo;

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-brand-white shadow-md transition hover:shadow-xl">
      <Link
        href={`/product/${product.id}`}
        className="relative block aspect-square w-full bg-gray-100"
      >
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 1024px) 50vw, 25vw"
          className="object-cover"
        />
        {hasDiscount && (
          <span className="absolute right-2 top-2 rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-brand-white sm:right-3 sm:top-3 sm:px-2.5 sm:py-1">
            -{discountPercent(product.compareAtPriceKobo!, product.priceKobo)}%
          </span>
        )}
        {outOfStock && (
          <span className="absolute left-3 top-3 rounded-full bg-gulf-blue px-3 py-1 text-xs font-medium text-brand-white">
            Out of stock
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <Link href={`/product/${product.id}`} className="flex-1">
          <h3 className="text-sm font-semibold text-gulf-blue sm:text-lg">
            {product.name}
          </h3>
          <p className="mt-1 text-xs text-gray-600 sm:text-sm">
            {product.dialColor} dial
          </p>
        </Link>

        <div className="mt-2 flex flex-wrap items-baseline gap-x-2 sm:mt-3">
          <p className="text-base font-bold text-persian-blue sm:text-xl">
            {formatKobo(product.priceKobo)}
          </p>
          {hasDiscount && (
            <p className="text-xs text-gray-400 line-through sm:text-sm">
              {formatKobo(product.compareAtPriceKobo!)}
            </p>
          )}
        </div>

        <div className="mt-3 sm:mt-4">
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
  );
}
