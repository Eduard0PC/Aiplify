export default function CardFlyer({ type, items, tiempoRango }) {
  return (
    <div className="bg-[#111] text-[#fefefe] font-bold w-[380px] p-5 rounded-sm border-4 border-[#e63946]">
      <header className="mb-6 border-b-2 border-[#f1faee] pb-2 text-center">
        <h2 className="text-3xl uppercase tracking-wider text-[#e63946]">
          MÁS ESCUCHADO
        </h2>
        <p className="text-sm text-[#fefefe]/70 mt-1">
          {tiempoRango} · {type === "artists" ? "Escena principal" : "Playlist esencial"}
        </p>
      </header>

      {type === "artists" && (
        <section className="space-y-4">
          {items.map((artist, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-[#222] p-3 border-l-4 border-[#e63946]"
            >
              <img
                src={artist.images?.[0]?.url}
                alt={artist.name}
                className="w-12 h-12 object-cover grayscale border-2 border-[#fefefe]"
              />
              <div className="flex-1">
                <div className="text-lg uppercase">{artist.name}</div>
                <div className="text-xs text-[#fefefe]/50"># {i + 1}</div>
              </div>
            </div>
          ))}
        </section>
      )}

      {type === "songs" && (
        <section className="space-y-4">
          {items.map((song, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-[#222] p-3 border-l-4 border-[#e63946]"
            >
              <img
                src={song.album.images?.[0]?.url}
                alt={song.name}
                className="w-12 h-12 object-cover grayscale border-2 border-[#fefefe]"
              />
              <div className="flex-1">
                <div className="text-lg">{song.name}</div>
                <div className="text-xs text-[#fefefe]/50">
                  {song.artists?.map((a) => a.name).join(", ")}
                </div>
              </div>
              <div className="text-xs text-[#fefefe]/50"># {i + 1}</div>
            </div>
          ))}
        </section>
      )}

      <footer className="mt-6 text-center text-xs text-[#fefefe]/40 uppercase tracking-widest">
        Aiplify.vercel.app
      </footer>
    </div>
  );
}
