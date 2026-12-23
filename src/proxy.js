import { NextResponse } from "next/server";

export function proxy(request) {
  const path = request.nextUrl.pathname;

  const isApiPath = path === "/api" || path.startsWith("/api/");

  if (isApiPath) {
    // if (isBrowserNavigation) {
    //   return NextResponse.redirect(new URL("/not-found", request.url));
    // }

    return NextResponse.next();
  }

  if (path === "/") {
    return NextResponse.redirect(new URL("/login"));
  }
  const isPublicPath = [
    "/signup",
    "/login",
    "/verifyemail",
    "/changepassword",
    "/setpassword",
  ].includes(path);
  const isAuthPage =
    path === "/signup" || path === "/login" || path === "/verifyemail";

  // Extracting token, if its there.
  const token = request.cookies.get("token")?.value;

  if (isAuthPage && token) {
    return NextResponse.redirect(new URL("/profile", request.url));
  }
  // Default: allow the request to proceed

  if (!isPublicPath && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/login",
    "/profile/:path*",
    "/signup",
    "/verifyemail",
    "/changepassword",
    "/setpassword",
    "/api/:path*",
  ],
};
