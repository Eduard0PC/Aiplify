import ArtistCard from "@/components/ArtistCard";
import SongCard from "@/components/SongCard";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { analizarConOpenRouter } from "@/lib/ia";

export const metadata = {
  title: "Home",
  description: "Pagina principal de Aiplify",
};

async function obtenerMensajeIA(artistNames) {
  try {
    console.log("Intentando conectar con IA para artistas:", artistNames);

    // Crear el prompt para la IA
    const artistList = artistNames.join(', ');
    const prompt = `Crea una sola frase, breve y divertida, que parezca hecha a la medida para mí, usando como base mis artistas más escuchados del mes: ${artistList}.
    La frase debe incluir al menos una referencia clara, ingeniosa o un chiste relacionado con la música, el estilo, letras o personalidad de uno o varios de esos artistas.
    Debe sonar original y única (evita frases genéricas o clichés), hacer énfasis que es del mes y tener un tono ingenioso, fresco y ligero, como si fuera un comentario espontáneo.
    No incluyas listas, párrafos ni explicaciones: solo la frase final sin comillas.`;


    console.log("Prompt enviado a la IA:", prompt);

    // Llamar directamente a la librería de IA
    const message = await analizarConOpenRouter(prompt);

    console.log("Mensaje IA recibido:", message);
    return message || "Disfruta de tu música favorita";
  } catch (error) {
    console.error("Error en obtenerMensajeIA:", error);
    return "Disfruta de tu música favorita";
  }
}

async function obtenerMensajeIACanciones(songNames) {
  try {
    console.log("Intentando conectar con IA para canciones:", songNames);
    
    const songList = songNames.join(', ');
    const prompt = `Crea una frase breve, ingeniosa y divertida que hable de mis canciones más escuchadas del mes: ${songList}.
    Que incluya alguna referencia original, chiste o comentario sobre las letras, estilo o ambiente de esas canciones.
    Debe ser fresco, único, y reflejar que es del mes actual. Solo una frase, sin explicaciones ni listas: solo la frase final sin comillas.`;

    console.log("Prompt enviado a la IA para canciones:", prompt);

    const message = await analizarConOpenRouter(prompt);

    console.log("Mensaje IA recibido para canciones:", message);
    return message || "Disfruta de tus canciones favoritas";
  } catch (error) {
    console.error("Error en obtenerMensajeIACanciones:", error);
    return "Disfruta de tus canciones favoritas";
  }
}

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <p>No estás autenticado</p>;
  }

  const accessToken = session.accessToken;

  // Obtener artistas TOP
  const res = await fetch("https://api.spotify.com/v1/me/top/artists?limit=5&time_range=short_term", {
    headers: { Authorization: `Bearer ${accessToken}` },
    next: { revalidate: 0 },
  });

  const data = await res.json();
  const topArtists = data.items || [];

  // Obtener canciones TOP
  const songsRes = await fetch("https://api.spotify.com/v1/me/top/tracks?limit=5&time_range=short_term", {
    headers: { Authorization: `Bearer ${accessToken}` },
    next: { revalidate: 0 },
  });

  const songsData = await songsRes.json();
  const topSongs = songsData.items || [];

  // Mensajes IA
  let mensajeIAArtistas = "Disfruta de tu música favorita";
  if (topArtists.length > 0) {
    const artistNames = topArtists.map((a) => a.name);
    mensajeIAArtistas = await obtenerMensajeIA(artistNames);
  }

  let mensajeIACanciones = "Disfruta de tus canciones favoritas";
  if (topSongs.length > 0) {
    const songNames = topSongs.map((s) => s.name);
    mensajeIACanciones = await obtenerMensajeIACanciones(songNames);
  }

  return (
    <div className="mt-20 min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        {/* Sección de Artistas */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Tus Artistas Más Escuchados del Mes</h2>
          <p className="text-[#b3b3b3] text-lg">{mensajeIAArtistas}</p>
        </div>

        <div className="space-y-6 mb-16">
          {topArtists.map((artist, index) => (
            <ArtistCard key={artist.id} artist={artist} position={index + 1} />
          ))}
        </div>

        {topArtists.length === 0 && (
          <div className="text-center py-12 mb-16">
            <div className="w-24 h-24 mx-auto mb-4 bg-[#282828] rounded-full flex items-center justify-center">
              {/* ícono opcional */}
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No hay artistas disponibles</h3>
            <p className="text-[#b3b3b3]">Escucha más música para ver tus artistas favoritos aquí</p>
          </div>
        )}

        {/* Sección de Canciones */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Tus Canciones Más Escuchadas del Mes</h2>
          <p className="text-[#b3b3b3] text-lg">{mensajeIACanciones}</p>
        </div>

        <div className="space-y-6">
          {topSongs.map((song, index) => (
            <SongCard key={song.id} song={song} position={index + 1} />
          ))}
        </div>

        {topSongs.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-[#282828] rounded-full flex items-center justify-center">
              {/* ícono opcional */}
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No hay canciones disponibles</h3>
            <p className="text-[#b3b3b3]">Escucha más música para ver tus canciones favoritas aquí</p>
          </div>
        )}
      </div>
    </div>
  );
}
