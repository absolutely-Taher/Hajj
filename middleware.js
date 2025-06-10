import { NextResponse } from "next/server";
import { getUser } from "./app/_lib/api/authAPI";

export async function middleware(request) {
  const user = await getUser();

  const pathname = request.nextUrl.pathname;

  if (!user || !pathname.startsWith(`/${user?.role?.toLowerCase()}`))
    return NextResponse.redirect(new URL("/login", request.url));

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin",
    "/admin/bills",
    "/admin/bills/billID",
    "/admin/new-users",
    "/admin/profile",
    "/admin/users",
    "/admin/workers",
    "/admin/workers/:workerID",
    "/charity",
    "/charity/deals",
    "/charity/profile",
    "/charity/profile/licenses",
    "/kitchen",
    "/kitchen/requests",
    "/kitchen/supplies-list",
    "/kitchen/supplies-list/productID",
    "/kitchen/leftovers",
    "/kitchen/profile",
    "/kitchen/profile/licenses",
    "/kitchen/profile/addresses",
    "/supplier",
    "/supplier/requests",
    "/supplier/supplies-list",
    "/supplier/supplies-list/supplyID",
    "/supplier/leftovers",
    "/supplier/profile",
    "/supplier/profile/licenses",
    "/campaign",
    "/campaign/profile",
    "/campaign/profile/licenses",
  ],
};
