import { NextResponse, type NextRequest } from "next/server";
import { resources } from "./data/resources";

// Keep published guides static. Check missing slugs before Next tries to cache
// a redirect as an on-demand resource page on the first request.
export function middleware(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (!slug || slug.includes(".") || Object.hasOwn(resources, slug))
    return NextResponse.next();
  const target = request.nextUrl.clone();
  target.pathname = "/signup";
  target.search = "";
  return NextResponse.redirect(target);
}
export const config = { matcher: "/resources/:slug" };
