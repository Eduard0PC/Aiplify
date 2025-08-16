export default function CardNeon({ type, items, tiempoRango }) {
    return (
        <div className="relative w-[350px] p-5 rounded-xl bg-gradient-to-br from-[#2a003f] via-[#3a0060] to-[#520082] border-2 border-[#39ff14]">
            <h2 className="text-center text-2xl font-bold mb-5 text-[#ff00ff] tracking-widest uppercase drop-shadow-[0_0_6px_#ff00ff]">
                {type === "artists"
                    ? `Artistas más escuchados ${tiempoRango} en Spotify`
                    : `Canciones más escuchadas ${tiempoRango} en Spotify`}
            </h2>
            <div className="grid grid-cols-1 gap-4">
                {type === "artists" &&
                    items.map((a, i) => (
                        <div key={i} className="flex items-center gap-4">
                            <img
                                src={a.images?.[0]?.url}
                                className="w-14 h-14 rounded-full border-2 border-[#39ff14] shadow-[0_0_10px_#39ff14]"
                            />
                            <span className="text-lg font-semibold text-white drop-shadow-[0_0_4px_#39ff14]">
                                {a.name}
                            </span>
                        </div>
                    ))}

                {type === "songs" &&
                    items.map((s, i) => (
                        <div key={i} className="flex items-center gap-4">
                            <img
                                src={s.album.images?.[0]?.url}
                                className="w-14 h-14 rounded-lg border-2 border-[#ff00ff] shadow-[0_0_10px_#ff00ff]"
                            />
                            <div>
                                <div className="text-lg font-semibold text-white drop-shadow-[0_0_4px_#ff00ff]">
                                    {s.name}
                                </div>
                                <div className="text-sm text-[#ff00ffbb] drop-shadow-[0_0_2px_#ff00ff]">
                                    {s.artists[0]?.name}
                                </div>
                            </div>
                        </div>
                    ))}
            </div>
            <div className="mt-5 text-center text-xs text-[#ffffff80] drop-shadow-[0_0_2px_#39ff14] tracking-wider">
                Hecho con Aiplify.vercel.app
            </div>
        </div>
    );
}
