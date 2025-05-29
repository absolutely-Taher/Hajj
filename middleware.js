import { NextResponse } from "next/server";
import { getUser } from "./app/_lib/api/authAPI";

export async function middleware(request) {
  const user = await getUser();

  const pathname = request.nextUrl.pathname;

  if (
    !user ||
    !pathname.startsWith(
      `/${
        user?.role.toLowerCase() === "kitchen"
          ? "food-center"
          : user?.role.toLowerCase()
      }`
    )
  )
    return NextResponse.redirect(new URL("/login", request.url));

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/charity", "/food-center", "/supplier", "/campaign"],
};
