export default function CardClassic({ type, items, tiempoRango }) {
  return (
    <div className="bg-gradient-to-br from-[#1DB954] to-[#191414] p-6 rounded-xl text-white w-[400px] shadow-2xl font-sans">
      <header className="mb-6 text-center">
        <h2 className="text-3xl font-extrabold leading-tight">
          {type === "artists"
            ? `Top Artistas`
            : `Top Canciones`}
        </h2>
        <p className="text-sm text-white/70 mt-1">
          {tiempoRango} en Spotify
        </p>
      </header>

      <section className="space-y-4">
        {type === "artists" &&
          items.map((a, i) => (
            <div key={i} className="flex items-center gap-4 bg-white/5 p-3 rounded-lg">
              <div className="relative">
                <img
                  src={a.images?.[0]?.url}
                  alt={a.name}
                  className="w-14 h-14 rounded-full border-2 border-white"
                />
                <span className="absolute -top-2 -left-2 bg-[#1DB954] text-xs font-bold px-2 py-1 rounded-full">
                  #{i + 1}
                </span>
              </div>
              <span className="text-lg font-medium">{a.name}</span>
            </div>
          ))}

        {type === "songs" &&
          items.map((s, i) => (
            <div key={i} className="flex items-center gap-4 bg-white/5 p-3 rounded-lg">
              <div className="relative">
                <img
                  src={s.album.images?.[0]?.url}
                  alt={s.name}
                  className="w-14 h-14 rounded-lg border-2 border-white"
                />
                <span className="absolute -top-2 -left-2 bg-[#1DB954] text-xs font-bold px-2 py-1 rounded-full">
                  #{i + 1}
                </span>
              </div>
              <div>
                <div className="text-lg font-semibold">{s.name}</div>
                <div className="text-sm text-white/60">{s.artists[0]?.name}</div>
              </div>
            </div>
          ))}
      </section>

      <footer className="mt-6 text-center text-xs text-white/40">
        Hecho con Aiplify.vercel.app
      </footer>
    </div>
  );
}
