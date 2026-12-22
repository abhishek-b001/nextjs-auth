import { NextResponse as response } from "next/server";

export function proxy(request) {
  const path = request.nextUrl.pathname;

  //   Public paths, which are accessible to everyone, before logged in
  const isPublicPath =
    path == "/signup" || path == "/login" || path == "/verifyemail";

  // Extracting token, if its there.
  const token = request.cookies.get("token")?.value || "";

  if (isPublicPath && token) {
    return response.redirect(new URl("/profile", request.url));
  }

  if (!isPublicPath && !token) {
    return response.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: [
    "/",
    "/profile",
    "/profile/:path*",
    "/login",
    "/signup",
    "/verifyemail",
  ],
};
