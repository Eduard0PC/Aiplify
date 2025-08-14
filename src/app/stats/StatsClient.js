'use client';
import { useRouter } from "next/navigation";
import ArtistCard from "@/components/ArtistCard";
import SongCard from "@/components/SongCard";
import MainstreamChart from "@/components/MusicGraph";

export default function StastsClient({ timeRange, topArtists, topSongs, mensajeIAArtistas, mensajeIACanciones, mainstream }) {
  const router = useRouter();

  const changeRange = (nuevo) => {
    router.push(`?time_range=${nuevo}`);
  };

  return (
    <div className="mt-20 min-h-screen p-8 max-w-4xl mx-auto">
      {/* Botones de rango */}
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => changeRange("short_term")}
          className={`cursor-pointer border px-4 py-2 rounded ${timeRange === "short_term" ? "bg-green-500/10 border-green-500" : "bg-gray-700/10 border-gray-700"}`}>
          Últimas 4 semanas
        </button>
        <button
          onClick={() => changeRange("medium_term")}
          className={`cursor-pointer border px-4 py-2 rounded ${timeRange === "medium_term" ? "bg-green-500/10 border-green-500" : "bg-gray-700/10 border-gray-700"}`}>
          Últimos 6 meses
        </button>
        <button
          onClick={() => changeRange("long_term")}
          className={`cursor-pointer border px-4 py-2 rounded ${timeRange === "long_term" ? "bg-green-500/10 border-green-500" : "bg-gray-700/10 border-gray-700"}`}>
          De toda la vida
        </button>
      </div>
      <MainstreamChart mainstream={mainstream} />
      {/* Artistas */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Tus Artistas Más Escuchados</h2>
        <p className="text-[#b3b3b3] text-lg">{mensajeIAArtistas}</p>
      </div>
      <div className="space-y-6 mb-16">
        {topArtists.length > 0 ? (
          topArtists.map((artist, index) => (
            <ArtistCard key={artist.id} artist={artist} position={index + 1} />
          ))
        ) : (
          <div className="text-center">
            <NoArtist className="size-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No hay artistas disponibles. Escucha más artistas</p>
          </div>
        )}
      </div>

      {/* Canciones */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Tus Canciones Más Escuchadas</h2>
        <p className="text-[#b3b3b3] text-lg">{mensajeIACanciones}</p>
      </div>
      <div className="space-y-6">
        {topSongs.length > 0 ? (
          topSongs.map((song, index) => (
            <SongCard key={song.id} song={song} position={index + 1} />
          ))
        ) : (
          <div className="text-center">
            <NoMusic className="size-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No hay canciones disponibles. Escucha más música</p>
          </div>
        )}
      </div>
    </div>
  );
}
