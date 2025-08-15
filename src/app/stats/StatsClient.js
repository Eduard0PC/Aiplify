'use client';
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import ArtistCard from "@/components/ArtistCard";
import SongCard from "@/components/SongCard";
import MainstreamChart from "@/components/MusicGraph";
import { toPng } from 'html-to-image';
import CardSpotify from "@/components/shareCards/CardSpotify";
import CardCode from "@/components/shareCards/CardCode";

export default function StatsClient({ timeRange, tiempoRango, topArtists, topSongs, mensajeIAArtistas, mensajeIACanciones, mainstream }) {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [shareType, setShareType] = useState(null); // 'artists' o 'songs'
  const [selectedTemplate, setSelectedTemplate] = useState("spotify");
  const cardRef = useRef(null);

  const templates = {
    spotify: CardSpotify,
    code: CardCode,
  };

  const SelectedCard = templates[selectedTemplate];

  const changeRange = (nuevo) => {
    router.push(`?time_range=${nuevo}`);
  };

  const openShare = (type) => {
    setShareType(type);
    setModalOpen(true);
  };

  const closeShare = () => {
    setModalOpen(false);
    setShareType(null);
  };

  const downloadImage = async () => {
    if (!cardRef.current) return;
    const dataUrl = await toPng(cardRef.current, { cacheBust: true, backgroundColor: "#181818" });
    const link = document.createElement('a');
    link.download = `${shareType}-spotify by Aiplify.png`;
    link.href = dataUrl;
    link.click();
  };
  return (
    <div className="mt-20 min-h-screen p-8 max-w-4xl mx-auto">
      {/* Botones de rango */}
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => changeRange("short_term")}
          className={`cursor-pointer border px-4 py-2 rounded ${timeRange === "short_term" ? "bg-green-500/10 border-green-500" : "bg-gray-700/10 border-gray-700"}`}
        >
          Últimas 4 semanas
        </button>
        <button
          onClick={() => changeRange("medium_term")}
          className={`cursor-pointer border px-4 py-2 rounded ${timeRange === "medium_term" ? "bg-green-500/10 border-green-500" : "bg-gray-700/10 border-gray-700"}`}
        >
          Últimos 6 meses
        </button>
        <button
          onClick={() => changeRange("long_term")}
          className={`cursor-pointer border px-4 py-2 rounded ${timeRange === "long_term" ? "bg-green-500/10 border-green-500" : "bg-gray-700/10 border-gray-700"}`}
        >
          De toda la vida
        </button>
      </div>

      <MainstreamChart mainstream={mainstream} />

      {/* Artistas */}
      <div className="mb-4">
        <div className="flex items-center justify-center gap-4">
          <h2 className="text-4xl font-bold mb-2">Tus Artistas Más Escuchados</h2>
          <button
            onClick={() => openShare("artists")}
            className="cursor-pointer px-3 py-1 bg-green-600 text-white rounded"
          >
            Compartir
          </button>

        </div>
        <p className="text-[#b3b3b3] text-center text-lg">{mensajeIAArtistas}</p>
      </div>
      <div className="space-y-6 mb-16">
        {topArtists.length > 0 ? (
          topArtists.map((artist, index) => (
            <ArtistCard key={artist.id} artist={artist} position={index + 1} />
          ))
        ) : (
          <div className="text-center">
            <NoArtist className="size-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No hay artistas disponibles. Escucha mas artístas</p>
          </div>
        )}
      </div>

      {/* Canciones */}
      <div className="mb-4">
        <div className="flex items-center justify-center gap-4">
          <h2 className="text-4xl font-bold">Tus Canciones Más Escuchadas</h2>
          <button
            onClick={() => openShare("songs")}
            className="cursor-pointer px-3 py-1 bg-green-600 text-white rounded"
          >
            Compartir
          </button>
        </div>
        <p className="text-[#b3b3b3] text-center text-lg">{mensajeIACanciones}</p>
      </div>
      <div className="space-y-6">
        {topSongs.length > 0 ? (
          topSongs.map((song, index) => (
            <SongCard key={song.id} song={song} position={index + 1} />
          ))
        ) : (
          <div className="text-center">
            <NoMusic className="size-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No hay Música disponible. Escucha mas canciones para mostrar</p>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
          <div className="bg-[#121212] p-6 rounded-lg relative max-h-[86vh] overflow-y-auto mt-12">
            <button
              onClick={closeShare}
              className="cursor-pointer absolute top-2 right-2 text-gray-400 hover:text-white text-xl"
            >
              ✕
            </button>

            {/* Selector de plantilla */}
            <div className="flex gap-2 mb-4"> 
              <button
                onClick={() => setSelectedTemplate("spotify")}
                className="px-3 py-1 bg-green-600 text-white rounded"
              >
                Spotify
              </button>
              <button
                onClick={() => setSelectedTemplate("code")}
                className="px-3 py-1 bg-gray-300 rounded"
              >
                Code
              </button>
            </div>

            {/* Vista previa de la tarjeta */}
            <div ref={cardRef}>
              <SelectedCard
                type={shareType}
                items={shareType === "artists" ? topArtists : topSongs}
                tiempoRango={tiempoRango}
              />
            </div>

            <button
              onClick={downloadImage}
              className="mt-4 w-full bg-green-600 py-2 rounded text-white"
            >
              Descargar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
