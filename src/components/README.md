# Componentes Reutilizables

## ArtistCard

Un componente reutilizable para mostrar información de artistas de Spotify con un diseño moderno y responsive.

### Props

| Prop | Tipo | Requerido | Descripción |
|------|------|------------|-------------|
| `artist` | `Object` | ✅ | Objeto con la información del artista |
| `position` | `number` | ❌ | Posición del artista en el ranking (opcional) |
| `className` | `string` | ❌ | Clases CSS adicionales para personalización |

### Estructura del objeto `artist`

```javascript
{
    id: string,           // ID único del artista
    name: string,         // Nombre del artista
    images: Array,        // Array de imágenes [{ url: string }]
    genres: Array,        // Array de géneros musicales
    popularity: number,   // Porcentaje de popularidad (0-100)
    followers: {          // Información de seguidores
        total: number
    }
}
```

### Características

- **Diseño responsive**: Se adapta a diferentes tamaños de pantalla
- **Animaciones**: Efectos hover y transiciones suaves
- **Badge de posición**: Muestra el ranking cuando se proporciona
- **Géneros musicales**: Etiquetas interactivas para los géneros
- **Barra de popularidad**: Visualización del nivel de popularidad
- **Estadísticas**: Muestra popularidad y número de seguidores
- **Personalizable**: Acepta clases CSS adicionales

### Ejemplos de uso

#### Uso básico
```jsx
<ArtistCard artist={artistData} />
```

#### Con posición (ranking)
```jsx
<ArtistCard 
    artist={artistData} 
    position={1} 
/>
```

#### Con estilos personalizados
```jsx
<ArtistCard 
    artist={artistData}
    position={2}
    className="border-2 border-purple-500"
/>
```

#### En un grid
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <ArtistCard artist={artist1} position={1} />
    <ArtistCard artist={artist2} position={2} />
</div>
```

### Archivos relacionados

- `ArtistCard.jsx` - Componente principal
- `ArtistCard.example.jsx` - Ejemplos de uso
- `HomeClient.jsx` - Implementación en la página principal

### Dependencias

- Tailwind CSS para estilos
- React para funcionalidad
- No requiere librerías externas adicionales
