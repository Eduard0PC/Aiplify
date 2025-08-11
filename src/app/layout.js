import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Aiplify",
  description: "Checa tus estadísticas de Spotify",
  icons: {
    icon: "/favicon.ico",
  }
};

export default async function RootLayout({ children }) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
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
