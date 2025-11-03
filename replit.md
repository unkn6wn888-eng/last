# MovieFlix - Aplicación de Películas Estilo Netflix

## Descripción General
MovieFlix es una aplicación web de streaming de películas al estilo Netflix que utiliza la API de TMDb (The Movie Database) para obtener información de películas, incluyendo portadas, valoraciones de IMDb, descripciones, reparto, y recomendaciones. La aplicación permite a los usuarios buscar películas, explorar tendencias, y reproducir películas a través de un reproductor iframe integrado.

## Tecnologías Utilizadas

### Frontend
- **React** con TypeScript
- **Wouter** para enrutamiento
- **TanStack Query** (React Query) para gestión de estado del servidor
- **Tailwind CSS** con **Shadcn UI** para componentes
- **Lucide React** para iconos

### Backend
- **Express.js** servidor API
- **TMDb API** para datos de películas
- **TypeScript** para type safety

### Diseño
- Paleta de colores oscuros (estilo Netflix)
- Color primario: Rojo (#FF0000)
- Diseño responsive adaptado a móviles, tablets y desktop
- Animaciones suaves y transiciones

## Estructura del Proyecto

```
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.tsx              # Cabecera con búsqueda
│   │   │   ├── Hero.tsx                # Sección hero de la portada
│   │   │   ├── MovieCard.tsx           # Tarjeta individual de película
│   │   │   ├── MovieCarousel.tsx       # Carrusel horizontal de películas
│   │   │   └── ui/                     # Componentes Shadcn
│   │   ├── pages/
│   │   │   ├── Home.tsx                # Página principal
│   │   │   ├── MovieDetail.tsx         # Página de detalles de película
│   │   │   └── SearchResults.tsx       # Página de resultados de búsqueda
│   │   ├── App.tsx                     # Aplicación principal con rutas
│   │   └── index.css                   # Estilos globales
│   └── index.html
├── server/
│   ├── routes.ts                       # Endpoints de la API
│   ├── tmdb.ts                         # Cliente de TMDb API
│   └── index.ts                        # Servidor Express
└── design_guidelines.md                # Guías de diseño
```

## Rutas de la Aplicación

### Frontend
- `/` - Página principal con hero y carruseles
- `/search?q={query}` - Resultados de búsqueda
- `/movie/{id}` - Detalles de película con reproductor

### Backend API
- `GET /api/movies/search?q={query}&page={page}` - Buscar películas
- `GET /api/movies/trending` - Películas en tendencia
- `GET /api/movies/popular` - Películas populares
- `GET /api/movies/top-rated` - Películas mejor valoradas
- `GET /api/movies/now-playing` - Películas en cines
- `GET /api/movies/{id}` - Detalles de película (incluye IMDb ID)
- `GET /api/movies/{id}/recommendations` - Recomendaciones

## Características Principales

### 1. Búsqueda de Películas
- Buscador en el header siempre visible
- Búsqueda en tiempo real con resultados de TMDb
- Paginación de resultados
- Grid responsive de tarjetas de películas

### 2. Exploración de Contenido
- Sección hero con película destacada
- Múltiples carruseles:
  - Tendencias
  - En Cines Ahora
  - Popular en MovieFlix
  - Mejor Valoradas
- Navegación horizontal con flechas

### 3. Detalles de Película
- Portada y backdrop de alta calidad
- Información completa:
  - Título, año, duración
  - Valoración de TMDb (escala /10)
  - Géneros
  - Sinopsis
  - Director y reparto principal
- Reproductor iframe integrado (`https://verhdlink.cam/movie/{imdbId}`)
- Sección de recomendaciones
- Manejo de errores robusto

### 4. Reproductor de Películas
- Integración con iframe de terceros
- Utiliza IMDb ID de TMDb para el enlace
- Aspect ratio 16:9
- Botón deshabilitado si no hay IMDb ID disponible

## Variables de Entorno

```
TMDB_API_KEY=tu_api_key_aqui
SESSION_SECRET=secret_generado_automaticamente
```

## Configuración de TMDb API

1. Crear cuenta en https://www.themoviedb.org/
2. Ir a Configuración → API
3. Solicitar API Key (Developer)
4. Copiar el API Key (v3 auth)
5. Agregar como secreto en Replit: `TMDB_API_KEY`

## Mejoras Implementadas

### Manejo de Errores
- Timeout de 10s en llamadas a TMDb
- Reintentos automáticos en queries
- Estados de error diferenciados:
  - Error de red/servidor (502)
  - Timeout (504)
  - Película no encontrada
- Mensajes de error amigables al usuario
- Valores por defecto para datos faltantes

### Optimización de Rendimiento
- Cache de queries con `staleTime` (5 min para búsquedas)
- Lazy loading de imágenes
- Paginación en búsquedas
- Query keys estructurados para mejor invalidación de cache

### Experiencia de Usuario
- Estados de carga descriptivos
- Botón "Volver al inicio" en páginas de error
- Mensaje cuando reproductor no está disponible
- Diseño responsive en todos los dispositivos
- Scroll horizontal suave en carruseles

## Flujo de Datos

1. Usuario interactúa con la UI (búsqueda, navegación)
2. Frontend realiza petición al backend Express
3. Backend consulta TMDb API con timeout y manejo de errores
4. TMDb devuelve datos de películas (incluye IMDb IDs)
5. Backend formatea y normaliza la respuesta
6. Frontend recibe datos y actualiza la UI
7. Para reproducción, se usa el IMDb ID en el iframe

## Comandos de Desarrollo

```bash
npm run dev    # Inicia servidor de desarrollo (puerto 5000)
```

## Créditos

- **TMDb API** para datos de películas
- **Shadcn UI** para componentes
- **Verhdlink.cam** para reproductor de películas

## Cambios Recientes (Noviembre 2025)

### Configuración en Replit
- ✅ Dependencias instaladas
- ✅ Vite configurado para proxy de Replit (HMR con WebSocket Secure)
- ✅ Workflow configurado en puerto 5000
- ✅ Deployment configurado (autoscale con build y run)
- ✅ TMDB_API_KEY configurado como secreto

### Correcciones de Bugs
- ✅ **Búsqueda corregida**: Solucionado el bug donde la búsqueda enviaba `[object Object]` en lugar de los parámetros de consulta. Ahora usa una función de query personalizada con URLSearchParams.
- ✅ **Navegación funcional**: Los enlaces del header (Inicio, Películas, Popular) ahora funcionan correctamente usando scroll suave hacia las secciones correspondientes en la página principal.

## Estado Actual

✅ Aplicación completamente funcional en Replit
✅ Integración con TMDb API funcionando
✅ Búsqueda de películas operativa con paginación
✅ Carruseles con datos reales
✅ Detalles de película con toda la información
✅ Reproductor iframe integrado con IMDb ID
✅ Navegación interna funcionando con scroll suave
✅ Manejo robusto de errores
✅ Diseño responsive estilo Netflix
