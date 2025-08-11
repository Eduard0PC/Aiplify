'use client';

import Image from "next/image";
import SpotifyIcon from "@/components/icons/SpotifyIcon";
import { signIn } from "next-auth/react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">

      <div className="mb-8">
        <Image
          src="/aiplify.svg"
          alt="Aiplify Logo"
          width={500}
          height={80}
          priority
        />
      </div>

      <p className="text-gray-400 max-w-md text-center mb-8">
        Bienvenido a <span className="text-green-500">Aiplify</span>. Conecta tu cuenta de Spotify para descubrir tus artistas más escuchados, playlists personalizadas y mucho más.
      </p>

      <button
        onClick={() => signIn("spotify")}
        className="cursor-pointer flex items-center gap-3 bg-green-500 hover:bg-green-400 text-black font-semibold px-6 py-3 rounded-full shadow-lg transition-transform transform hover:scale-105"
      >
        <SpotifyIcon className="size-6" />
        Iniciar sesión con Spotify
      </button>

    </div>
  );
}
