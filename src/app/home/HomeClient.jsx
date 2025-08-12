'use client';

import { useEffect, useState } from "react";
import ArtistCard from "../../components/ArtistCard";

export default function HomeClient({ session }) {
    const [topArtists, setTopArtists] = useState([]);

    useEffect(() => {
        const fetchTopArtists = async () => {
            try {
                const res = await fetch("https://api.spotify.com/v1/me/top/artists?limit=5&time_range=short_term", {
                    headers: {
                        Authorization: `Bearer ${session.accessToken}`,
                    },
                });
                const data = await res.json();
                setTopArtists(data.items || []);
            } catch (error) {
                console.error("Error al obtener artistas:", error);
            }
        };

        fetchTopArtists();
    }, [session]);

    return (
        <div className="mt-20 min-h-screen p-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">
                        Tus Artistas Más Escuchados del Mes
                    </h2>
                    <p className="text-[#b3b3b3] text-lg">
                        Descubre tu música favorita y explora nuevos artistas
                    </p>
                </div>
                
                <div className="space-y-6">
                    {topArtists.map((artist, index) => (
                        <ArtistCard 
                            key={artist.id}
                            artist={artist}
                            position={index + 1}
                        />
                    ))}
                </div>
                
                {/* Mensaje cuando no hay artistas */}
                {topArtists.length === 0 && (
                    <div className="text-center py-12">
                        <div className="w-24 h-24 mx-auto mb-4 bg-[#282828] rounded-full flex items-center justify-center">
                            <svg className="w-12 h-12 text-[#b3b3b3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">No hay artistas disponibles</h3>
                        <p className="text-[#b3b3b3]">Escucha más música para ver tus artistas favoritos aquí</p>
                    </div>
                )}
            </div>
        </div>
    );
}
