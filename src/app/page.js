'use client';

import { signIn } from "next-auth/react";
import SpotifyIcon from "@/components/icons/SpotifyIcon";
import FeatureCard from "@/components/FeatureCard";
import Image from "next/image";

export default function LoginPage() {
  return (
    <>
      {/* Fondo*/}
      <div className="absolute inset-0 -z-10 min-h-screen w-full [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,rgba(29,185,84,0.8)_100%)]"></div>

      <section id="#aiplify" className="h-screen flex flex-col items-center justify-center">
        <Image src="/aiplify.svg" alt="Aiplify Logo" width={500} height={80} priority />

        <p className="text-gray-400 max-w-lg text-center mt-8 mb-8 text-lg">
          Bienvenido a <span className="text-green-500">Aiplify</span>. Conecta tu cuenta de Spotify para recibir tus estadísticas de tus artistas favoritos y recomendaciones con IA.
        </p>

        <button
          onClick={() => signIn("spotify")}
          className="cursor-pointer flex items-center gap-3 bg-green-500 hover:bg-green-400 text-black font-semibold px-8 py-4 rounded-full shadow-lg text-lg"
        >
          <SpotifyIcon className="size-6" />
          Iniciar sesión con Spotify
        </button>
      </section>

      {/* Tarjetas */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 py-20 max-w-5xl w-full px-8 mx-auto">
        <FeatureCard
          title="Estadísticas Detalladas"
          description="Descubre tus artistas y canciones más escuchados en diferentes periodos"
        />
        <FeatureCard
          title="Recomendaciones IA"
          description="Recibe sugerencias personalizadas basadas en tus gustos musicales."
        />
        <FeatureCard
          title="Comparte"
          description="Comparte las canciones o artistas que más has escuchado"
        />
        <FeatureCard
          title="Descubre Nueva Música"
          description="Explora artistas emergentes y tendencias globales, basados en tus gustos musicales"
        />
      </section>
    </>
  );
}
