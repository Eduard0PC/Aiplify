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
      <body>
        <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 
          [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,rgba(29,185,84,0.8)_100%)]">
        </div>
        <Providers session={session}>
          <Header session={session} />
          {children}
        </Providers>
      </body>
    </html>
  );
}
