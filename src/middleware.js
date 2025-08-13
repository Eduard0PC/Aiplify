import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function middleware(req) {
  const token = await getToken({ req });
  const { pathname } = req.nextUrl;

  // Si el usuario ya está autenticado y va al login se manda a /home
  if (pathname === "/" && token) {
    return NextResponse.redirect(new URL("/home", req.url));
  }

  // Si intenta entrar a /home y no está autenticado se mandarla al login
  if (pathname.startsWith("/home") && !token) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/home/:path*", "/stats/:path*"],
};
