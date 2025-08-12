// Ejemplos de uso del componente ArtistCard

import ArtistCard from './ArtistCard';

// Ejemplo 1: Tarjeta con posición
const artistWithPosition = {
    id: "1",
    name: "Taylor Swift",
    images: [{ url: "https://example.com/taylor.jpg" }],
    genres: ["Pop", "Country", "Folk"],
    popularity: 95,
    followers: { total: 50000000 }
};

// Ejemplo 2: Tarjeta sin posición (para listas sin ranking)
const artistWithoutPosition = {
    id: "2",
    name: "Drake",
    images: [{ url: "https://example.com/drake.jpg" }],
    genres: ["Hip-Hop", "R&B", "Pop"],
    popularity: 88,
    followers: { total: 45000000 }
};

// Ejemplo 3: Tarjeta con estilos personalizados
const artistWithCustomStyles = {
    id: "3",
    name: "Bad Bunny",
    images: [{ url: "https://example.com/badbunny.jpg" }],
    genres: ["Reggaeton", "Latin Pop", "Trap"],
    popularity: 92,
    followers: { total: 48000000 }
};

export default function ArtistCardExamples() {
    return (
        <div className="space-y-6 p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Ejemplos de uso de ArtistCard</h2>
            
            {/* Ejemplo 1: Con posición */}
            <div>
                <h3 className="text-lg font-semibold text-white mb-3">Con posición (ranking)</h3>
                <ArtistCard 
                    artist={artistWithPosition}
                    position={1}
                />
            </div>
            
            {/* Ejemplo 2: Sin posición */}
            <div>
                <h3 className="text-lg font-semibold text-white mb-3">Sin posición (lista simple)</h3>
                <ArtistCard 
                    artist={artistWithoutPosition}
                />
            </div>
            
            {/* Ejemplo 3: Con estilos personalizados */}
            <div>
                <h3 className="text-lg font-semibold text-white mb-3">Con estilos personalizados</h3>
                <ArtistCard 
                    artist={artistWithCustomStyles}
                    position={3}
                    className="border-2 border-purple-500 hover:border-purple-300"
                />
            </div>
            
            {/* Ejemplo 4: Grid de tarjetas */}
            <div>
                <h3 className="text-lg font-semibold text-white mb-3">Grid de tarjetas</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <ArtistCard 
                        artist={artistWithPosition}
                        position={1}
                    />
                    <ArtistCard 
                        artist={artistWithoutPosition}
                        position={2}
                    />
                </div>
            </div>
        </div>
    );
}
