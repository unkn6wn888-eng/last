import { useState, useEffect } from "react";
import { useLocation, useSearch } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import MovieCard, { type Movie } from "@/components/MovieCard";
import { Button } from "@/components/ui/button";

interface SearchResponse {
  movies: Movie[];
  totalPages: number;
  totalResults: number;
}

export default function SearchResults() {
  const searchParams = useSearch();
  const [, setLocation] = useLocation();
  const query = new URLSearchParams(searchParams).get("q") || "";
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useQuery<SearchResponse>({
    queryKey: ["/api/movies/search", query, page],
    queryFn: async () => {
      const params = new URLSearchParams({ q: query, page: page.toString() });
      const res = await fetch(`/api/movies/search?${params}`, {
        credentials: "include",
      });
      if (!res.ok) {
        throw new Error(`${res.status}: ${res.statusText}`);
      }
      return res.json();
    },
    enabled: !!query,
    retry: 1,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  useEffect(() => {
    setPage(1);
  }, [query]);

  const handleSearch = (newQuery: string) => {
    setLocation(`/search?q=${encodeURIComponent(newQuery)}`);
  };

  const movies = data?.movies || [];
  const totalPages = data?.totalPages || 1;
  const totalResults = data?.totalResults || 0;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header onSearch={handleSearch} />
      
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">
            Resultados para "{query}"
          </h1>
          {totalResults > 0 && (
            <p className="text-muted-foreground">
              {totalResults} {totalResults === 1 ? "resultado" : "resultados"} encontrados
            </p>
          )}
        </div>

        {isLoading ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground">Buscando películas...</p>
          </div>
        ) : isError ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground">Error al buscar películas. Intenta de nuevo.</p>
          </div>
        ) : movies.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground">No se encontraron películas</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center gap-4 mt-12">
                <Button
                  variant="outline"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  data-testid="button-prev-page"
                >
                  Anterior
                </Button>
                <div className="flex items-center gap-2 px-4">
                  <span className="text-sm text-muted-foreground">
                    Página {page} de {totalPages}
                  </span>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  data-testid="button-next-page"
                >
                  Siguiente
                </Button>
              </div>
            )}
          </>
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
