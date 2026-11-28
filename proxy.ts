import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isAdminAuthorized } from "@/lib/auth";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminPage = pathname.startsWith("/admin");
  const isProtectedAdminApi =
    (pathname.startsWith("/api/case-studies") || pathname.startsWith("/api/guides")) &&
    request.method === "POST";
  const isProtectedLeadsGet = pathname.startsWith("/api/leads") && request.method === "GET";

  if (!isAdminPage && !isProtectedAdminApi && !isProtectedLeadsGet) {
    return NextResponse.next();
  }

  if (isAdminAuthorized(request)) {
    return NextResponse.next();
  }

  if (isAdminPage) {
    return new NextResponse("Authentication required", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="AFOSOP Admin Dashboard"',
      },
    });
  }

  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export const config = {
  matcher: ["/admin/:path*", "/api/case-studies", "/api/guides", "/api/leads"],
};
