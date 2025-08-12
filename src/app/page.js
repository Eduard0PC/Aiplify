'use client';

import { signIn } from "next-auth/react";
import SpotifyIcon from "@/components/icons/SpotifyIcon";
import Image from "next/image";

export default function LoginPage() {
  return (
    <>
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 
    [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,rgba(29,185,84,0.8)_100%)]">
      </div>
      <div className="min-h-screen flex flex-col items-center justify-center">
        <Image src="/aiplify.svg" alt="Aiplify Logo" width={500} height={80} priority />

        <p className="text-gray-400 max-w-md text-center mt-8 mb-8">
          Bienvenido a <span className="text-green-500">Aiplify</span>. Conecta tu cuenta de Spotify para recibir tus estadísticas de tus artistas favoritos y recomendaciones con IA.
        </p>

        <button
          onClick={() => signIn("spotify")}
          className="flex items-center gap-3 bg-green-500 hover:bg-green-400 text-black font-semibold px-6 py-3 rounded-full shadow-lg"
        >
          <SpotifyIcon className="size-6" />
          Iniciar sesión con Spotify
        </button>
      </div>
    </>
  );
}
