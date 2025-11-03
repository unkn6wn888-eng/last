import { useRoute, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Star, Clock, Calendar, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import MovieCarousel from "@/components/MovieCarousel";
import { useState } from "react";
import type { Movie } from "@/components/MovieCard";

interface MovieDetails {
  id: string;
  tmdbId: number;
  title: string;
  posterUrl: string;
  backdropUrl: string;
  rating: number;
  year: number | null;
  overview: string;
  runtime: number;
  genres: string[];
  director: string;
  cast: string[];
  imdbId: string | null;
}

export default function MovieDetail() {
  const [, params] = useRoute("/movie/:id");
  const [showPlayer, setShowPlayer] = useState(false);
  const movieId = params?.id;

  const { data: movie, isLoading: isLoadingMovie, isError, error } = useQuery<MovieDetails>({
    queryKey: ["/api/movies", movieId],
    enabled: !!movieId,
    retry: 2,
  });

  const { data: recommendations } = useQuery<Movie[]>({
    queryKey: ["/api/movies", movieId, "recommendations"],
    enabled: !!movieId && !!movie,
    retry: 1,
  });

  if (isLoadingMovie) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Cargando película...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <div className="text-foreground text-lg">Error al cargar la película</div>
        <div className="text-muted-foreground text-sm">
          {error instanceof Error ? error.message : "Por favor, intenta de nuevo más tarde"}
        </div>
        <Link href="/">
          <Button>Volver al inicio</Button>
        </Link>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <div className="text-foreground text-lg">Película no encontrada</div>
        <Link href="/">
          <Button>Volver al inicio</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="relative">
        <div
          className="h-[60vh] lg:h-[70vh] bg-cover bg-center relative"
          style={{ backgroundImage: `url(${movie.backdropUrl})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />

          <Link href="/">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 left-4 z-10 bg-background/60 backdrop-blur-md hover:bg-background/80"
              data-testid="button-back"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        <div className="relative -mt-40 md:-mt-48 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8">
            <div className="w-48 md:w-64 lg:w-72 mx-auto md:mx-0">
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full rounded-md shadow-2xl"
                data-testid="img-poster"
              />
            </div>

            <div className="space-y-6">
              <div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" data-testid="text-movie-title">
                  {movie.title}
                </h1>

                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 bg-primary/90 px-3 py-1.5 rounded-full">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-bold" data-testid="text-movie-rating">
                      {movie.rating.toFixed(1)}/10
                    </span>
                  </div>
                  {movie.year && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span data-testid="text-movie-year">{movie.year}</span>
                    </div>
                  )}
                  {movie.runtime && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span data-testid="text-movie-runtime">{movie.runtime} min</span>
                    </div>
                  )}
                </div>

                {movie.genres && movie.genres.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {movie.genres.map((genre: string) => (
                      <span
                        key={genre}
                        className="text-sm px-3 py-1 bg-card rounded-full border border-border"
                        data-testid={`badge-genre-${genre.toLowerCase()}`}
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                )}

                <Button
                  size="lg"
                  className="gap-2 mb-6"
                  onClick={() => setShowPlayer(true)}
                  disabled={!movie.imdbId}
                  data-testid="button-play-movie"
                >
                  <Play className="w-5 h-5 fill-current" />
                  {movie.imdbId ? "Reproducir Ahora" : "Reproductor no disponible"}
                </Button>
                {!movie.imdbId && (
                  <p className="text-sm text-muted-foreground mb-6">
                    Esta película aún no tiene un enlace de reproducción disponible
                  </p>
                )}

                <p className="text-base md:text-lg text-foreground/90 leading-relaxed max-w-3xl" data-testid="text-movie-description">
                  {movie.overview}
                </p>
              </div>

              <div className="space-y-3">
                {movie.director && (
                  <div>
                    <span className="text-sm font-semibold text-muted-foreground">Director: </span>
                    <span className="text-sm" data-testid="text-movie-director">{movie.director}</span>
                  </div>
                )}
                {movie.cast && movie.cast.length > 0 && (
                  <div>
                    <span className="text-sm font-semibold text-muted-foreground">Reparto: </span>
                    <span className="text-sm" data-testid="text-movie-cast">{movie.cast.join(", ")}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showPlayer && movie.imdbId && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mt-12">
          <div className="bg-card rounded-lg overflow-hidden shadow-2xl">
            <div className="aspect-backdrop">
              <iframe
                src={`https://verhdlink.cam/movie/${movie.imdbId}`}
                className="w-full h-full"
                allowFullScreen
                title={movie.title}
                data-testid="iframe-player"
              />
            </div>
          </div>
        </div>
      )}

      {recommendations && recommendations.length > 0 && (
        <div className="mt-20">
          <MovieCarousel title="Recomendaciones" movies={recommendations} />
        </div>
      )}

      <footer className="bg-card/50 border-t border-border py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2024 MovieFlix. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
