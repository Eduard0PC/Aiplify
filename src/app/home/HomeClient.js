'use client';
import ArtistCard from "@/components/ArtistCard";
import SongCard from "@/components/SongCard";
import ActionCard from "@/components/ActionCard";
import StatsIcon from "@/components/icons/StatsIcon";
import PlaylistIcon from "@/components/icons/PlaylistIcon";
import { useRouter } from "next/navigation";
import NoMusic from "@/components/icons/NoMusic";
import NoArtist from "@/components/icons/NoArtist";

export default function HomeClient({ topArtist, topSong, mensajeIA }) {
  const router = useRouter();

  const handleStats = () => {
    router.push("/stats");
  }
  const handlePlaylist = () => {
    alert("PROXIMAMENTE");
  }
  return (
    <div className="mt-20 min-h-screen p-8 max-w-4xl mx-auto">

      {/* Encabezado */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Tu artista y canción más escuchados recientemente</h2>
        <p className="text-[#b3b3b3] text-lg">{mensajeIA}</p>
      </div>

      {/* Artista */}
      <div className="mb-8">
        {topArtist ? (
          <ArtistCard artist={topArtist} position={1} customTheme={{
            bg: "from-[#0a0a0a] via-[#2e003e] to-[#8e2de2]",
            border: "border-[#ff00ff]",
            borderHover: "hover:border-[#ff4dff]",
            shadow: "hover:shadow-[#ff00ff]/40",
            badge: "from-[#b066ff] to-[#8e2de2]",
            titleHover: "group-hover:text-[#00f5ff]",
            artistHover: "group-hover:text-[#ff00ff]",
            albumBg: "from-[#1a0033] to-[#660066]",
            albumBorder: "border-[#ff00ff]",
            statBg: "from-[#1a0033] to-[#660066]",
            statBorder: "border-[#ff00ff]/30",
            pulseColor: "bg-[#00f5ff]",
            barBg: "from-[#ff00ff] to-[#8e2de2]"
          }} />
        ) : (
          <div className="text-center">
            <NoArtist className="size-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No hay artistas disponibles. Escucha mas artístas</p>
          </div>
        )}
      </div>

      {/* Canción */}
      <div className="mb-8">
        {topSong ? (
          <SongCard song={topSong} position={1} customTheme={{
            bg: "from-[#1a1a1a] via-[#662200] to-[#ff6a33]",
            border: "border-[#ffc233]",
            borderHover: "hover:border-[#ffe066]",
            shadow: "hover:shadow-[#ff6a33]/40",
            badge: "from-[#ff3333] to-[#ff884d]",
            titleHover: "group-hover:text-[#ffe066]",
            artistHover: "group-hover:text-[#ff884d]",
            albumBg: "from-[#662200] to-[#993300]",
            albumBorder: "border-[#ff6a33]",
            statBg: "from-[#662200] to-[#993300]",
            statBorder: "border-[#ff6a33]/30",
            pulseColor: "bg-[#ff884d]",
            barBg: "from-[#ff6a33] to-[#ffc233]"
          }} />
        ) : (
          <div className="text-center">
            <NoMusic className="size-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No hay Música disponible. Escucha mas canciones para mostrar</p>
          </div>
        )}
      </div>

      <div className="text-center mt-12 mb-6">
        <h2 className="text-4xl font-bold mb-4">Más opciones</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ActionCard
          title="Ver más estadísticas"
          onClick={handleStats}
          className="border-green-600 hover:border-white bg-gradient-to-r from-green-700 to-green-900"
          icon={<StatsIcon className="size-12" />}
        />

        <ActionCard
          title="Generar Playlist"
          onClick={handlePlaylist}
          className="border-green-600 hover:border-white bg-gradient-to-r from-green-700 to-green-900"
          icon={<PlaylistIcon className="size-12" />}
        />
      </div>

    </div>
  );
}
