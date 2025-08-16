export default function CardClassic({ type, items, tiempoRango }) {
  return (
    <div className="border border-green-500 bg-gradient-to-br from-[#0f2e0f] via-[#123d12] to-[#0a230a] p-4 rounded-lg text-white w-[350px]">
      <h2 className="text-2xl font-bold text-center mb-4">
        {type === "artists"
          ? `Artistas más escuchados ${tiempoRango} en Spotify`
          : `Canciones más escuchadas ${tiempoRango} en Spotify`}
      </h2>

      {type === "artists" &&
        items.map((a, i) => (
          <div key={i} className="border border-green-500/30 p-3 rounded-lg flex items-center bg-gradient-to-br from-[#1e2b0d] to-[#2a3a5a] gap-3 mb-2">
            <img src={a.images?.[0]?.url} className="w-12 h-12 rounded-lg" />
            <span className="font-semibold text-xl">{a.name}</span>
          </div>
        ))}

      {type === "songs" &&
        items.map((s, i) => (
          <div key={i} className="flex items-center gap-3 mb-2">
            <img src={s.album.images?.[0]?.url} className="w-12 h-12 rounded-lg" />
            <div>
              <div className="font-bold">{s.name}</div>
              <div className="text-sm opacity-70">{s.artists[0]?.name}</div>
            </div>
          </div>
        ))}
      <h3 className="text-white/10 text-center">Hecho con Aiplify.vercel.app</h3>
    </div>
  );
}
