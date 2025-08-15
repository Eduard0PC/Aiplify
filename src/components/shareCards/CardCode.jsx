export default function CardCode({ type, items, tiempoRango }) {
  return (
    <div className="bg-[#1e1e1e] p-4 rounded-lg shadow-lg w-[350px] text-sm font-mono text-gray-100">
      <pre className="whitespace-pre-wrap">
        <span className="text-green-400">const</span>{" "}
        <span className="text-blue-400">
          {type === "artists" ? "topArtistas_Spotify" : "topTracks_Spotify"}
        </span>{" "}
        = {"{\n"}
        <span className="ml-4 text-purple-400">
          durante
        </span>
        : "<span className="text-yellow-300">{tiempoRango}</span>",
        {"\n"}
        <span className="ml-4 text-purple-400">
          {type === "artists" ? "artistas" : "canciones"}
        </span>
        : [
        {items.map((item, i) => (
          <div key={i} className="ml-8">
            "<span className="text-cyan-300">
              {type === "artists"
                ? `${i + 1}. ${item.name}`
                : `${i + 1}. ${item.name} — ${item.artists[0]?.name}`}
            </span>",
          </div>
        ))}
        <span className="ml-4">]</span>
        {"\n}"}
      </pre>
      <div className="mt-3 text-gray-500 text-xs text-center">
        // Hecho con Aiplify.vercel.app
      </div>
    </div>
  );
}
