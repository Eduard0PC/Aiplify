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

function traducirTimeRange(timeRange) {
  const equivalencias = {
    short_term: "las últimas 4 semanas",
    medium_term: "los últimos 6 meses",
    long_term: "de toda su vida"
  };
  return equivalencias[timeRange] || timeRange;
}

async function obtenerMensajeIAArtistas(artistNames, timeRange) {
  if (!artistNames.length) return defaultMessage.artists;
  const periodo = traducirTimeRange(timeRange);
  const prompt = `
    Durante ${periodo}, esta persona estuvo escuchando estos artistas mucho más tiempo: ${artistNames.join(', ')}.
    Escribe **una sola frase** breve, ingeniosa y divertida que:
    1. Incluya una referencia clara y reconocible a uno o más de estos artistas.
    2. Mencione de forma natural el periodo de tiempo "${periodo}", integrándolo como parte del chiste o comentario.
    La frase debe dirigirse a esta persona como si alguien más hablara, evitando clichés y explicaciones.
    No uses comillas: escribe únicamente la frase final.
  `;
  return await analizarConOpenRouter(prompt);
}

async function obtenerMensajeIACanciones(songNames, timeRange) {
  if (!songNames.length) return defaultMessage.songs;
  const periodo = traducirTimeRange(timeRange);
  const prompt = `
    Durante ${periodo}, esta persona escuchó estas canciones mucho más tiempo: ${songNames.join(', ')}.
    Escribe **una sola frase** breve, ingeniosa y divertida que:
    1. Juegue creativamente con los títulos de estas canciones.
    2. Mencione de manera natural el periodo de tiempo "${periodo}" como parte del chiste o comentario.
    La frase debe dirigirse a esta persona como si alguien más hablara, evitando clichés y explicaciones.
    No uses comillas: escribe únicamente la frase final.
  `;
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

  // Fecth de top 50 
  const resArtists50 = await fetch(`https://api.spotify.com/v1/me/top/artists?limit=50&time_range=${timeRange}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    next: { revalidate: 0 },
  });
  const dataArtists50 = await resArtists50.json();
  const topArtists50 = dataArtists50.items || [];

  const resSongs50 = await fetch(`https://api.spotify.com/v1/me/top/tracks?limit=50&time_range=${timeRange}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    next: { revalidate: 0 },
  });
  const dataSongs50 = await resSongs50.json();
  const topSongs50 = dataSongs50.items || [];

  function obtenerTopGeneros(artists, limit) {
    const generoCount = {};

    artists.forEach((artist) => {
      artist.genres.forEach((genre) => {
        generoCount[genre] = (generoCount[genre] || 0) + 1;
      });
    });

    return Object.entries(generoCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([genre, count]) => ({ genre, count }));
  }

  const topGenres = obtenerTopGeneros(topArtists50, 5);

  function mainstream(items) {
    if (!items.length) return 0;
    const average = items.reduce((acc, item) => acc + item.popularity, 0) / items.length;
    return Math.round(average);
  }

  // mainstream con 50
  const mainstreamArtistas = mainstream(topArtists50);
  const mainstreamCanciones = mainstream(topSongs50);
  const mainstreamTotal = Math.round((mainstreamArtistas + mainstreamCanciones) / 2);

  // Mensajes IA 
  const mensajeIAArtistas = await obtenerMensajeIAArtistas(topArtists.map(a => a.name), timeRange);
  const mensajeIACanciones = await obtenerMensajeIACanciones(topSongs.map(s => s.name), timeRange);

  return (
    <StatsClient
      timeRange={timeRange}
      tiempoRango={traducirTimeRange(timeRange)}
      topArtists={topArtists}
      topSongs={topSongs}
      topGenres={topGenres}
      mensajeIAArtistas={mensajeIAArtistas}
      mensajeIACanciones={mensajeIACanciones}
      mainstream={mainstreamTotal}
    />
  );
}
