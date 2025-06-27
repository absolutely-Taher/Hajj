import { NextResponse } from "next/server";
import { getCookies } from "./app/_lib/utils/cookies";

export async function middleware(request) {
  const token = await getCookies("token");

  const pathname = request.nextUrl.pathname;

  if (!token) return NextResponse.redirect(new URL("/login", request.url));

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin",
    "/admin/bills",
    "/admin/bills/:type",
    "/admin/bills/:type/:billCode",
    "/admin/new-users",
    "/admin/new-users/:userID",
    "/admin/profile",
    "/admin/profile/:settings",
    "/admin/users",
    "/admin/users/:userID",
    "/admin/users/:userID/:itemID",
    "/admin/workers",
    "/admin/workers/:workerID",

    "/charity",
    "/charity/:surplusID",
    "/charity/donations",
    "/charity/donations/:donationCode",
    "/charity/profile",
    "/charity/profile/licenses",
    "/charity/profile/addresses",
    "/charity/profile/settings",

    "/kitchen",
    "/kitchen/cart",
    "/kitchen/checkout",
    "/kitchen/leftovers",
    "/kitchen/meals-list",
    "/kitchen/meals-list/:mealID",
    "/kitchen/orders",
    "/kitchen/orders/:orderCode",
    "/kitchen/profile",
    "/kitchen/profile/licenses",
    "/kitchen/profile/addresses",
    "/kitchen/profile/settings",
    "/kitchen/requests",
    "/kitchen/requests/:orderCode",
    "/kitchen/supplies",
    "/kitchen/supplies/:productID",
    "/kitchen/surplus-requests",
    "/kitchen/surplus-requests/:orderCode",

    "/supplier",
    "/supplier/leftovers",
    "/supplier/profile",
    "/supplier/profile/licenses",
    "/supplier/profile/settings",
    "/supplier/requests",
    "/supplier/requests/:requestID",
    "/supplier/supplies-list",
    "/supplier/supplies-list/:supplyID",
    "/supplier/surplus-requests",
    "/supplier/surplus-requests/:orderID",

    "/campaign",
    "/campaign/:mealID",
    "/campaign/cart",
    "/campaign/checkout",
    "/campaign/orders/:orderCode",
    "/campaign/profile",
    "/campaign/profile/addresses",
    "/campaign/profile/licenses",
    "/campaign/profile/settings",
  ],
};
