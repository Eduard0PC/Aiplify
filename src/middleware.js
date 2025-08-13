import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function middleware(req) {
  const token = await getToken({ req });
  const { pathname } = req.nextUrl;

  // Usuario logueado intentando ir al login ("/")
  if (token && pathname === "/") {
    return NextResponse.redirect(new URL("/home", req.url));
  }

  // Usuario NO logueado intentando ir a cualquier ruta distinta de "/"
  if (!token && pathname !== "/") {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/home/:path*", "/stats/:path*",],
};
