'use client';
/*PAGINA GENERICA DE HOME */

import { useSession, signOut } from "next-auth/react";
import { useEffect, useState } from "react";

export default function Home() {
  const { data: session, status } = useSession();
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    if (session?.expires) {
      const updateTimeLeft = () => {
        const now = new Date().getTime();
        const expires = new Date(session.expires).getTime();
        const diff = expires - now;

        if (diff <= 0) {
          setTimeLeft("Sesión expirada");
          return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

        if (days > 0) {
          setTimeLeft(`${days}d ${hours}h ${minutes}m`);
        } else if (hours > 0) {
          setTimeLeft(`${hours}h ${minutes}m`);
        } else {
          setTimeLeft(`${minutes}m`);
        }
      };

      updateTimeLeft();
      const interval = setInterval(updateTimeLeft, 60000); // Actualizar cada minuto

      return () => clearInterval(interval);
    }
  }, [session]);

  if (status === "loading") return <p>Cargando...</p>;
  if (!session) return <p>No estás autenticado</p>;

  return (
    <div className="mt-20 min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Bienvenido, {session.user.name}</h1>
          <p className="text-white/80 mt-2">
            Sesión activa: {timeLeft}
          </p>
        </div>

        {/* Aquí irá el contenido principal de tu app */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 p-6 text-white">
          <p>Tu dashboard de Aiplify está listo para mostrar:</p>
          <ul className="mt-4 space-y-2">
            <li>• Tus artistas más escuchados</li>
            <li>• Playlists personalizadas</li>
            <li>• Estadísticas de escucha</li>
          </ul>
        </div>
      </div>
    </div>
  );
}