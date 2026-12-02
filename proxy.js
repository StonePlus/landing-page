import { NextResponse } from "next/server";

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const isUnderConstructionEnabled =
    process.env.UNDER_CONSTRUCTION_ENABLED === "true";

  if (pathname === "/em-desenvolvimento") {
    return isUnderConstructionEnabled
      ? NextResponse.next()
      : NextResponse.rewrite(new URL("/_not-found", request.url));
  }

  if (
    !isUnderConstructionEnabled ||
    process.env.VERCEL_ENV !== "production"
  ) {
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL("/em-desenvolvimento", request.url));
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|_not-found|.*\\..*).*)"],
};
