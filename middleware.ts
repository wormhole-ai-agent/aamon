import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isAdminAuthorized } from "./lib/access";

export async function middleware(request: NextRequest) {
  if (await isAdminAuthorized(request.headers)) {
    return NextResponse.next();
  }
  return new NextResponse("Unauthorized", { status: 401 });
}

export const config = { matcher: ["/admin/:path*"] };
