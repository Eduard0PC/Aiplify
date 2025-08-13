import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import StatsClient from "./StatsClient";
import { analizarConOpenRouter } from "@/lib/ia";

export const metadata = {
  title: "Stats - Aiplify",
  description: "Revisa tus artistas y canciones favoritas",
};

const defaultMessage = {
  artists: "Disfruta de tus artistas favoritos",
  songs: "Disfruta de tus canciones favoritas",
};

async function obtenerMensajeIAArtistas(artistNames, timeRange) {
  if (!artistNames.length) return defaultMessage.artists;
  const prompt = `Crea una frase breve e ingeniosa sobre mis artistas más escuchados (${timeRange}): ${artistNames.join(', ')}.
  Hazla divertida y original, como si fuera un comentario espontáneo.`;
  return await analizarConOpenRouter(prompt);
}

async function obtenerMensajeIACanciones(songNames, timeRange) {
  if (!songNames.length) return defaultMessage.songs;
  const prompt = `Crea una frase breve e ingeniosa sobre mis canciones más escuchadas (${timeRange}): ${songNames.join(', ')}.
  Hazla divertida y original, como si fuera un comentario espontáneo.`;
  return await analizarConOpenRouter(prompt);
}

export default async function Stats(props) {
  const searchParams = await props.searchParams;
  const timeRange = searchParams.time_range || "short_term";

  const session = await getServerSession(authOptions);
  if (!session) return <p>No estás autenticado</p>;

  const accessToken = session.accessToken;

  // Fetch artistas
  const resArtists = await fetch(`https://api.spotify.com/v1/me/top/artists?limit=5&time_range=${timeRange}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    next: { revalidate: 0 },
  });
  const dataArtists = await resArtists.json();
  const topArtists = dataArtists.items || [];

  // Fetch canciones
  const resSongs = await fetch(`https://api.spotify.com/v1/me/top/tracks?limit=5&time_range=${timeRange}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    next: { revalidate: 0 },
  });
  const dataSongs = await resSongs.json();
  const topSongs = dataSongs.items || [];

  function mainstream(items) {
    if (!items.length) return 0;
    const average = items.reduce((acc, item) => acc + item.popularity, 0) / items.length;
    return Math.round(average);
  }

  const mainstreamArtistas = mainstream(topArtists);
  const mainstreamCanciones = mainstream(topSongs);
  const mainstreamTotal = Math.round((mainstreamArtistas + mainstreamCanciones) / 2);

  // Mensajes IA 
  const mensajeIAArtistas = await obtenerMensajeIAArtistas(topArtists.map(a => a.name), timeRange);
  const mensajeIACanciones = await obtenerMensajeIACanciones(topSongs.map(s => s.name), timeRange);

  return (
    <StatsClient
      timeRange={timeRange}
      topArtists={topArtists}
      topSongs={topSongs}
      mensajeIAArtistas={mensajeIAArtistas}
      mensajeIACanciones={mensajeIACanciones}
      mainstream={mainstreamTotal}
    />
  );
}
