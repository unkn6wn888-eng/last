import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MovieCarousel from "@/components/MovieCarousel";
import type { Movie } from "@/components/MovieCard";

export default function Home() {
  const [, setLocation] = useLocation();

  // Fetch trending movies for hero
  const { data: trendingData } = useQuery<Movie[]>({
    queryKey: ["/api/movies/trending"],
  });

  // Fetch popular movies
  const { data: popularData } = useQuery<Movie[]>({
    queryKey: ["/api/movies/popular"],
  });

  // Fetch top rated movies
  const { data: topRatedData } = useQuery<Movie[]>({
    queryKey: ["/api/movies/top-rated"],
  });

  // Fetch now playing movies
  const { data: nowPlayingData } = useQuery<Movie[]>({
    queryKey: ["/api/movies/now-playing"],
  });

  // Handle scroll to section from URL hash
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash && (trendingData || popularData || nowPlayingData)) {
      setTimeout(() => {
        const element = document.getElementById(hash);
        element?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [trendingData, popularData, nowPlayingData]);

  const trendingMovies = trendingData || [];
  const popularMovies = popularData || [];
  const topRatedMovies = topRatedData || [];
  const nowPlayingMovies = nowPlayingData || [];

  const heroMovie = trendingMovies[0];

  const handleSearch = (query: string) => {
    setLocation(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header onSearch={handleSearch} />
      
      {heroMovie && (
        <Hero
          title={heroMovie.title}
          description={heroMovie.overview || ""}
          rating={heroMovie.rating}
          year={heroMovie.year || 2024}
          genres={[]}
          backdropUrl={heroMovie.backdropUrl || ""}
          movieId={heroMovie.id}
        />
      )}

      <div className="space-y-12 pb-20">
        {trendingMovies.length > 0 && (
          <div id="inicio">
            <MovieCarousel title="Tendencias" movies={trendingMovies} />
          </div>
        )}
        {nowPlayingMovies.length > 0 && (
          <div id="peliculas">
            <MovieCarousel title="En Cines Ahora" movies={nowPlayingMovies} />
          </div>
        )}
        {popularMovies.length > 0 && (
          <div id="popular">
            <MovieCarousel title="Popular en MovieFlix" movies={popularMovies} />
          </div>
        )}
        {topRatedMovies.length > 0 && (
          <MovieCarousel title="Mejor Valoradas" movies={topRatedMovies} />
        )}
      </div>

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
