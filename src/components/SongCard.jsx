'use client';

export default function SongCard({ song, position, className = "", customTheme}) {
    const getCardTheme = (popularity) => {
        if (popularity >= 80) {
            return {
                bg: "from-[#2d1b0d] via-[#4a2c0f] to-[#8b4513]",
                border: "border-[#ffd700]",
                borderHover: "hover:border-[#ffed4e]",
                shadow: "hover:shadow-[#ffd700]/30",
                badge: "from-[#ffd700] to-[#ff8c00]",
                titleHover: "group-hover:text-[#ffd700]",
                artistHover: "group-hover:text-[#ffed4e]",
                albumBg: "from-[#3d2b0d] to-[#5a3a0f]",
                albumBorder: "border-[#ffd700]",
                statBg: "from-[#3d2b0d] to-[#5a3a0f]",
                statBorder: "border-[#ffd700]/30",
                pulseColor: "bg-[#ffd700]",
                barBg: "from-[#ffd700] to-[#ff8c00]"
            };
        } else if (popularity >= 60) {
            return {
                bg: "from-[#0d1b2d] via-[#0f2c4a] to-[#134a8b]",
                border: "border-[#4a90e2]",
                borderHover: "hover:border-[#64b5f6]",
                shadow: "hover:shadow-[#4a90e2]/20",
                badge: "from-[#4a90e2] to-[#1e3a8a]",
                titleHover: "group-hover:text-[#64b5f6]",
                artistHover: "group-hover:text-[#64b5f6]",
                albumBg: "from-[#1e2b3d] to-[#2a3a5a]",
                albumBorder: "border-[#4a90e2]",
                statBg: "from-[#1e2b3d] to-[#2a3a5a]",
                statBorder: "border-[#4a90e2]/30",
                pulseColor: "bg-[#4a90e2]",
                barBg: "from-[#4a90e2] to-[#1e3a8a]"
            };
        } else if (popularity >= 40) {
            return {
                bg: "from-[#0d2d1b] via-[#0f4a2c] to-[#138b4a]",
                border: "border-[#10b981]",
                borderHover: "hover:border-[#34d399]",
                shadow: "hover:shadow-[#10b981]/20",
                badge: "from-[#10b981] to-[#047857]",
                titleHover: "group-hover:text-[#34d399]",
                artistHover: "group-hover:text-[#34d399]",
                albumBg: "from-[#1e2b3d] to-[#2a3a5a]",
                albumBorder: "border-[#10b981]",
                statBg: "from-[#1e2b0d] to-[#2a3a5a]",
                statBorder: "border-[#10b981]/30",
                pulseColor: "bg-[#10b981]",
                barBg: "from-[#10b981] to-[#047857]"
            };
        } else {
            return {
                bg: "from-[#2d0d2d] via-[#4a0f4a] to-[#8b138b]",
                border: "border-[#a855f7]",
                borderHover: "hover:border-[#c084fc]",
                shadow: "hover:shadow-[#a855f7]/20",
                badge: "from-[#a855f7] to-[#3a0fd4]",
                titleHover: "group-hover:text-[#c084fc]",
                artistHover: "group-hover:text-[#c084fc]",
                albumBg: "from-[#3d1e3d] to-[#5a2a5a]",
                albumBorder: "border-[#a855f7]",
                statBg: "from-[#3d1e3d] to-[#5a2a5a]",
                statBorder: "border-[#a855f7]/30",
                pulseColor: "bg-[#a855f7]",
                barBg: "from-[#a855f7] to-[#3a0fd4]"
            };
        }
    };

    const getPopularityColor = (popularity) => {
        if (popularity >= 80) return "text-[#ffd700]";
        if (popularity >= 60) return "text-[#64b5f6]";
        if (popularity >= 40) return "text-[#34d399]";
        return "text-[#c084fc]";
    };

    const getPopularityText = (popularity) => {
        if (popularity >= 80) return "Muy Popular";
        if (popularity >= 60) return "Popular";
        if (popularity >= 40) return "Conocida";
        return "Emergente";
    };

    const formatDuration = (ms) => {
        const minutes = Math.floor(ms / 60000);
        const seconds = ((ms % 60000) / 1000).toFixed(0);
        return `${minutes}:${seconds.padStart(2, '0')}`;
    };

    const handleCardClick = () => {
        if (song.external_urls?.spotify) {
            window.open(song.external_urls.spotify, '_blank');
        }
    };

    const theme = customTheme || getCardTheme(song.popularity);

    return (
        <div
            onClick={handleCardClick}
            className={`group relative bg-gradient-to-br ${theme.bg} border ${theme.border} hover:${theme.borderHover} rounded-lg p-4 sm:p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${theme.shadow} ${className} cursor-pointer`}
        >
            {/* Badge de posición */}
            {position && (
                <div className={`absolute -top-2 -left-2 sm:-top-3 sm:-left-3 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br ${theme.badge} rounded-full flex items-center justify-center text-white font-bold text-base sm:text-lg shadow-lg`}>
                    #{position}
                </div>
            )}

            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
                {/* Imagen del álbum */}
                <div className="relative flex-shrink-0 flex justify-center">
                    <img
                        src={song.album?.images[0]?.url}
                        alt={song.album?.name || song.name}
                        className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-lg shadow-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg"></div>
                </div>

                {/* Información de la canción */}
                <div className="flex-1 space-y-3 sm:space-y-4 text-center sm:text-left w-full">
                    <div>
                        <h3 className={`text-xl sm:text-2xl font-bold text-white ${theme.titleHover} transition-colors duration-300 mb-2`}>
                            {song.name}
                        </h3>

                        {/* Artista */}
                        <p className={`text-lg sm:text-xl text-[#b3b3b3] ${theme.artistHover} transition-colors duration-300 mb-3`}>
                            {song.artists?.map(artist => artist.name).join(', ')}
                        </p>

                        {/* Álbum */}
                        {song.album && (
                            <div className="flex flex-wrap gap-2 mb-3 sm:mb-4 justify-center sm:justify-start">
                                <span
                                    className={`px-3 py-1 bg-gradient-to-r ${theme.albumBg} border ${theme.albumBorder} rounded-full text-sm text-[#ecf0f1] font-medium hover:text-white transition-all duration-200`}
                                >
                                    {song.album.name}
                                </span>
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6">
                        {/* Popularidad */}
                        <div className={`bg-gradient-to-br ${theme.statBg} p-3 sm:p-4 rounded-lg border ${theme.statBorder}`}>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[#b3b3b3] text-xs sm:text-sm font-medium">Popularidad</span>
                                <div className="flex items-center space-x-2">
                                    <div className={`w-2 h-2 ${theme.pulseColor} rounded-full animate-pulse`}></div>
                                    <span className="text-xs sm:text-sm text-[#ecf0f1]">
                                        {getPopularityText(song.popularity)}
                                    </span>
                                </div>
                            </div>
                            <div className={`text-xl sm:text-2xl font-bold ${getPopularityColor(song.popularity)}`}>
                                {song.popularity}%
                            </div>
                            {/* Barra de popularidad */}
                            <div className="w-full bg-[#34495e] rounded-full h-2 mt-2">
                                <div
                                    className={`bg-gradient-to-r ${theme.barBg} h-2 rounded-full transition-all duration-500`}
                                    style={{ width: `${song.popularity}%` }}
                                ></div>
                            </div>
                        </div>

                        {/* Duración */}
                        <div className={`bg-gradient-to-br ${theme.statBg} p-3 sm:p-4 rounded-lg border ${theme.statBorder}`}>
                            <span className="text-[#ecf0f1] text-xs sm:text-sm font-medium block mb-2">Duración</span>
                            <div className="text-xl sm:text-2xl font-bold text-white">
                                {formatDuration(song.duration_ms)}
                            </div>
                            <div className="text-[#ecf0f1] text-xs sm:text-sm mt-1">
                                minutos
                            </div>
                        </div>

                        {/* Fecha de lanzamiento */}
                        {song.album?.release_date && (
                            <div className={`bg-gradient-to-br ${theme.statBg} p-3 sm:p-4 rounded-lg border ${theme.statBorder}`}>
                                <span className="text-[#ecf0f1] text-xs sm:text-sm font-medium block mb-2">Lanzamiento</span>
                                <div className="text-xl sm:text-2xl font-bold text-white">
                                    {new Date(song.album.release_date).getFullYear()}
                                </div>
                                <div className="text-[#ecf0f1] text-xs sm:text-sm mt-1">
                                    {new Date(song.album.release_date).toLocaleDateString('es-ES', { month: 'short', day: 'numeric' })}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Indicador visual de que es clickeable */}
            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className={`w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br ${theme.badge} rounded-full flex items-center justify-center shadow-lg`}>
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                </div>
            </div>
        </div>
    );
}
