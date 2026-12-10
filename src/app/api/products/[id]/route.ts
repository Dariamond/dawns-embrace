// Product detail + admin mutations.
//   GET    /api/products/[id]  — public product detail.
//   PATCH  /api/products/[id]  — admin edit (name/description/dialColor/price/stock/isActive).
//   DELETE /api/products/[id]  — admin soft-delete (isActive=false + Cloudinary cleanup).

import { NextResponse } from "next/server";

import { deleteAsset, deleteImage } from "@/lib/cloudinary";
import { getProduct } from "@/lib/products";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { productUpdateSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }
  return NextResponse.json({ product });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  if (user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const { id } = await params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = productUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const existing = await getProduct(id);
  if (!existing) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  // Old price must stay above the effective selling price. Check when either
  // field changes (a price drop can't leave a lower stored old price either).
  const effectivePrice = parsed.data.priceKobo ?? existing.priceKobo;
  const effectiveOld =
    parsed.data.compareAtPriceKobo !== undefined
      ? parsed.data.compareAtPriceKobo
      : existing.compareAtPriceKobo;
  if (
    (parsed.data.compareAtPriceKobo !== undefined ||
      parsed.data.priceKobo !== undefined) &&
    effectiveOld !== null &&
    effectiveOld <= effectivePrice
  ) {
    return NextResponse.json(
      { error: "Old price must be higher than the current price." },
      { status: 400 },
    );
  }

  const product = await prisma.product.update({
    where: { id },
    data: parsed.data,
  });

  return NextResponse.json({ product });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  if (user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("mode");

  const existing = await getProduct(id);
  if (!existing) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  // Hard-delete: permanently remove the product, its sub-images, and its
  // Cloudinary assets. Blocked when the product has order history.
  if (mode === "hard") {
    const orderCount = await prisma.orderItem.count({
      where: { productId: id },
    });
    if (orderCount > 0) {
      return NextResponse.json(
        {
          error:
            "This product has existing orders. Deactivate it instead of permanently deleting.",
        },
        { status: 409 },
      );
    }

    // Best-effort Cloudinary cleanup for the main image + every sub-image
    // (never blocks the delete). Cascade removes the ProductImage rows.
    if (existing.imagePublicId) {
      await deleteAsset(existing.imagePublicId, "image");
    }
    for (const image of existing.images) {
      if (image.publicId) {
        await deleteAsset(image.publicId, "image");
      }
    }

    await prisma.product.delete({ where: { id } });

    return NextResponse.json({ ok: true });
  }

  // Soft-delete: hide from the storefront rather than destroying order history.
  const product = await prisma.product.update({
    where: { id },
    data: { isActive: false },
  });

  // Best-effort Cloudinary cleanup (never blocks the deactivation).
  if (existing.imagePublicId) {
    await deleteImage(existing.imagePublicId);
  }

  return NextResponse.json({ product });
}
