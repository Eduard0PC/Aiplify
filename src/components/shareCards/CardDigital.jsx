export default function CardDigital({ type, items, tiempoRango }) {
  return (
    <div className="bg-[#ffffff] text-[#000000] font-sans w-[380px] p-6 border-[3px] border-[#000000]">
      <header className="mb-6 border-b-[2px] border-[#000000] pb-2">
        <h2 className="text-xl font-extrabold uppercase tracking-tight">
          {type === "artists" ? "Artistas más escuchados" : "Canciones más escuchadas"}
        </h2>
        <p className="text-xs mt-1">en las {tiempoRango}</p>
      </header>

      {type === "artists" && (
        <section className="grid grid-cols-1 gap-4">
          {items.map((artist, i) => (
            <div
              key={i}
              className="grid grid-cols-[auto_1fr] gap-3 items-center border-[2px] border-[#000000] p-2"
            >
              <img
                src={artist.images?.[0]?.url}
                alt={artist.name}
                className="w-12 h-12 object-cover"
              />
              <div>
                <div className="text-base font-bold uppercase">{artist.name}</div>
                <div className="text-xs">Posición: {i + 1}</div>
              </div>
            </div>
          ))}
        </section>
      )}

      {type === "songs" && (
        <section className="grid grid-cols-1 gap-4">
          {items.map((song, i) => (
            <div
              key={i}
              className="grid grid-cols-[auto_1fr] gap-3 items-center border-[2px] border-[#000000] p-2"
            >
              <img
                src={song.album.images?.[0]?.url}
                alt={song.name}
                className="w-12 h-12 object-cover"
              />
              <div>
                <div className="text-base font-bold">{song.name}</div>
                <div className="text-xs">{song.artists?.map((a) => a.name).join(", ")}</div>
                <div className="text-xs">Posición: {i + 1}</div>
              </div>
            </div>
          ))}
        </section>
      )}

      <footer className="mt-6 text-[10px] uppercase text-center border-t-[2px] border-[#000000] pt-2">
        Aiplify.vercel.app
      </footer>
    </div>
  );
}
