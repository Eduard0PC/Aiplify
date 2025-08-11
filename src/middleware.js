import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    // Si el usuario está autenticado y está en la página principal (login)
    if (req.nextUrl.pathname === "/" && req.nextauth.token) {
      // Redirigir directamente a /home - NO puede acceder al login
      return NextResponse.redirect(new URL("/home", req.url))
    }
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Página principal (/) - solo usuarios NO autenticados
        if (req.nextUrl.pathname === "/") {
          return !token // true si NO hay token, false si hay token
        }
        // Otras rutas requieren autenticación
        return !!token
      }
    }
  }
)

export const config = {
  matcher: [
    "/",           // Proteger página principal (solo usuarios NO autenticados)
    "/home/:path*" // Proteger rutas de home (solo usuarios autenticados)
  ]
}