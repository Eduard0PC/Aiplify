import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import HomeClient from "./HomeClient";
import { analizarConOpenRouter } from "@/lib/ia";

const defaultMessage = "Disfruta de tu música favorita";

export const metadata = {
  title: "Home - Aiplify",
  description: "Revisa tu artista y canción favorita, ademas de poder acceder a más funciones",
};

async function obtenerMensajeIA(artistName, songName) {
  if (!artistName && !songName) return defaultMessage;

  const prompt = `Crea una frase breve, ingeniosa y personalizada sobre mi artista más escuchado (${artistName}) 
  y mi canción más escuchada (${songName}) recientemente. 
  Aunque no estén relacionados, incluye al menos una referencia creativa o chiste sutil relacionado 
  con el estilo, letra o fama del artista, o con la vibra/tema de la canción. 
  Escríbelo como si fuera un comentario espontáneo que haría un amigo que me conoce bien, 
  evitando frases genéricas y haciéndolo sentir único. (SOLO DAME LA FRASE, SIN COMILLAS)`;

  return await analizarConOpenRouter(prompt);
}

export default async function Home() {

  const session = await getServerSession(authOptions);
  if (!session) return <p>No estás autenticado</p>;

  const accessToken = session.accessToken;

  // Fetch artistas
  const resArtist = await fetch(`https://api.spotify.com/v1/me/top/artists?limit=1&time_range=short_term`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    next: { revalidate: 0 },
  });
  const dataArtist = await resArtist.json();
  const topArtist = dataArtist.items?.[0] || null;

  // Fetch canciones
  const resSong = await fetch(`https://api.spotify.com/v1/me/top/tracks?limit=1&time_range=short_term`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    next: { revalidate: 0 },
  });
  const dataSong = await resSong.json();
  const topSong = dataSong.items?.[0] || null;

  // Mensajes IA
  const mensajeIA = await obtenerMensajeIA(topArtist?.name, topSong?.name);

  return (
    <HomeClient
      topArtist={topArtist}
      topSong={topSong}
      mensajeIA={mensajeIA}
    />
  );
}
