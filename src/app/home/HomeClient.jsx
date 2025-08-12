'use client';

import { useEffect, useState } from "react";

export default function HomeClient({ session }) {
    const [topArtists, setTopArtists] = useState([]);

    useEffect(() => {
        const fetchTopArtists = async () => {
            try {
                const res = await fetch("https://api.spotify.com/v1/me/top/artists?limit=10", {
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
                <h2 className="text-2xl font-semibold mb-4">Tus 5 artistas más escuchados</h2>
                <ul className="space-y-4">
                    {topArtists.map((artist) => (
                        <li key={artist.id} className="flex items-center space-x-4">
                            <img
                                src={artist.images[0]?.url}
                                alt={artist.name}
                                className="w-16 h-16 "
                            />
                            <span className="text-lg">{artist.name}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
