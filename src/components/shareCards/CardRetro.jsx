export default function CardRetro({ type, items, tiempoRango }) {
  return (
    <div className="bg-[#f4f1ea] border-[6px] border-[#222] rounded-xl w-[360px] p-5 shadow-[0_0_20px_rgba(0,0,0,0.3)] font-sans text-[#222]">
      <div className="bg-[#dcd6c1] p-3 rounded-md mb-4 text-center">
        <h2 className="text-xl font-bold uppercase tracking-wide">
          {type === "artists" ? "Artistas más escuchados" : "Canciones más escuchadas"}
        </h2>
        <p className="text-xs text-[#555] mt-1">{tiempoRango} en Spotify</p>
      </div>

      <div className="space-y-3">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 bg-[#fff] p-2 rounded-md border border-[#ccc] shadow-sm"
          >
            <div className="w-10 h-10 bg-[#222] rounded-sm flex items-center justify-center text-white font-bold text-sm">
              {i + 1}
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold">
                {type === "artists" ? item.name : item.name}
              </div>
              {type === "songs" && (
                <div className="text-xs text-[#666]">{item.artists[0]?.name}</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center text-[10px] text-[#888] italic">
        Hecho con Aiplify.vercel.app
      </div>
    </div>
  );
}
