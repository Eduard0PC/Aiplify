import ArtistCard from "@/components/ArtistCard";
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

  // Obtener mensaje IA llamando al API route
  let mensajeIA = "Disfruta de tu música favorita";

  if (topArtists.length > 0) {
    const artistNames = topArtists.map((a) => a.name);
    mensajeIA = await obtenerMensajeIA(artistNames);
  }

  return (
    <div className="mt-20 min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Tus Artistas Más Escuchados del Mes</h2>
          <p className="text-[#b3b3b3] text-lg">{mensajeIA}</p>
        </div>

        <div className="space-y-6">
          {topArtists.map((artist, index) => (
            <ArtistCard key={artist.id} artist={artist} position={index + 1} />
          ))}
        </div>

        {topArtists.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-[#282828] rounded-full flex items-center justify-center">
              {/* ícono opcional */}
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No hay artistas disponibles</h3>
            <p className="text-[#b3b3b3]">Escucha más música para ver tus artistas favoritos aquí</p>
          </div>
        )}
      </div>
    </div>
  );
}
