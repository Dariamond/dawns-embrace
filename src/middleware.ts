// Pre-launch lock. Until the launch time, only admins can open the storefront
// pages (shop, product, cart, checkout, intro, orders, account) or call the
// checkout/product APIs. Everyone else is sent to the landing page, which shows
// the countdown. Auth pages, the admin, and the payment webhook stay open.

import { getToken } from "next-auth/jwt";
import { NextResponse, type NextRequest } from "next/server";

import { isLaunched, LAUNCH_LABEL } from "@/lib/launch";

export async function middleware(req: NextRequest) {
  if (isLaunched()) {
    return NextResponse.next();
  }

  // Admins can preview and test the store before launch.
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET?.trim(),
  });
  if (token?.role === "ADMIN") {
    return NextResponse.next();
  }

  if (req.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json(
      { error: `The store opens on ${LAUNCH_LABEL}.` },
      { status: 403 },
    );
  }

  const url = req.nextUrl.clone();
  url.pathname = "/";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/shop/:path*",
    "/product/:path*",
    "/cart/:path*",
    "/checkout/:path*",
    "/intro/:path*",
    "/orders/:path*",
    "/account/:path*",
    "/api/checkout/:path*",
    "/api/products",
    "/api/products/:path*",
  ],
};
