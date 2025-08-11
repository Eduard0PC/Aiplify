import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import HomeClient from "./HomeClient";

export const metadata = {
  title: "Home",
  description: "Pagina principal de Aiplify",
};

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <p>No estás autenticado</p>;
  }

  return <HomeClient session={session} />;
}