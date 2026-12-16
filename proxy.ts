import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isAdminAuthorized } from "./lib/access";
import { LOCALE_COOKIE } from "./lib/i18n/config";
import { decideProxy } from "./lib/i18n/routing";

export async function proxy(request: NextRequest) {
  const decision = decideProxy({
    pathname: request.nextUrl.pathname,
    cookieLocale: request.cookies.get(LOCALE_COOKIE)?.value,
    acceptLanguage: request.headers.get("accept-language"),
  });
  if (decision.kind === "admin") {
    if (await isAdminAuthorized(request.headers)) {
      return NextResponse.next();
    }
    return new NextResponse("Unauthorized", { status: 401 });
  }
  if (decision.kind === "pass") {
    return NextResponse.next();
  }
  const url = request.nextUrl.clone();
  url.pathname = decision.pathname;
  const response = NextResponse.redirect(url, decision.status);
  response.headers.set("Vary", "Cookie, Accept-Language");
  return response;
}

export const config = {
  matcher: ["/admin/:path*", String.raw`/((?!_next/|_vinext/|.*\.\w+$).*)`],
};
