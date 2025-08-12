'use client';
import ArtistCard from "@/components/ArtistCard";
import SongCard from "@/components/SongCard";

export default function HomeClient({ topArtist, topSong, mensajeIA }) {


  return (
    <div className="mt-20 min-h-screen p-8 max-w-4xl mx-auto">

      {/* Artista */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Tu artista y canción más escuchados recientemente</h2>
        <p className="text-[#b3b3b3] text-lg">{mensajeIA}</p>
      </div>
      <div className="mb-8">
        <ArtistCard artist={topArtist} position={1} />
      </div>

      <div>
        <SongCard song={topSong} position={1} />
      </div>
    </div>
  );
}
