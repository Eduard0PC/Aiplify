import "./globals.css";
import Providers from "@/components/Providers";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Header from "@/components/Header";

export const metadata = {
  title: "Aiplify",
  description: "Checa tus estadísticas de Spotify con IA",
  icons: {
    icon: "/favicon.ico",
  },
};

export default async function RootLayout({ children }) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="es">
      <body className="min-h-screen bg-black">
        {/* Fondo fijo que cubre toda la página */}
        <div className="fixed inset-0 bg-[#1DB954] bg-[size:20px_20px] opacity-20 blur-[100px] -z-10"></div>
        
        {/* Fondo adicional para asegurar cobertura completa */}
        <div className="fixed inset-0 bg-black -z-20"></div>
        
        <Providers session={session}>
          <Header session={session} />
          <main className="relative z-10">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
