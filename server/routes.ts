import type { Express } from "express";
import { createServer, type Server } from "http";
import {
  searchMovies,
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getNowPlayingMovies,
  getMovieDetails,
  getMovieRecommendations,
  getSimilarMovies,
  getPosterUrl,
  getBackdropUrl,
} from "./tmdb";

export async function registerRoutes(app: Express): Promise<Server> {
  // Search movies
  app.get("/api/movies/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      const page = parseInt(req.query.page as string) || 1;
      
      if (!query) {
        return res.status(400).json({ error: "Query parameter is required" });
      }
      
      const data = await searchMovies(query, page);
      
      const movies = data.results.map((movie) => ({
        id: movie.id.toString(),
        tmdbId: movie.id,
        title: movie.title,
        posterUrl: getPosterUrl(movie.poster_path),
        backdropUrl: getBackdropUrl(movie.backdrop_path),
        rating: movie.vote_average,
        year: movie.release_date ? new Date(movie.release_date).getFullYear() : null,
        overview: movie.overview,
      }));
      
      res.json({
        movies,
        totalPages: data.total_pages,
        totalResults: data.total_results,
      });
    } catch (error) {
      console.error("Search error:", error);
      res.status(500).json({ error: "Failed to search movies" });
    }
  });

  // Get trending movies
  app.get("/api/movies/trending", async (req, res) => {
    try {
      const timeWindow = (req.query.timeWindow as "day" | "week") || "week";
      const movies = await getTrendingMovies(timeWindow);
      
      const formattedMovies = movies.map((movie) => ({
        id: movie.id.toString(),
        tmdbId: movie.id,
        title: movie.title,
        posterUrl: getPosterUrl(movie.poster_path),
        backdropUrl: getBackdropUrl(movie.backdrop_path),
        rating: movie.vote_average,
        year: movie.release_date ? new Date(movie.release_date).getFullYear() : null,
        overview: movie.overview,
      }));
      
      res.json(formattedMovies);
    } catch (error) {
      console.error("Trending movies error:", error);
      res.status(500).json({ error: "Failed to fetch trending movies" });
    }
  });

  // Get popular movies
  app.get("/api/movies/popular", async (req, res) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const movies = await getPopularMovies(page);
      
      const formattedMovies = movies.map((movie) => ({
        id: movie.id.toString(),
        tmdbId: movie.id,
        title: movie.title,
        posterUrl: getPosterUrl(movie.poster_path),
        backdropUrl: getBackdropUrl(movie.backdrop_path),
        rating: movie.vote_average,
        year: movie.release_date ? new Date(movie.release_date).getFullYear() : null,
        overview: movie.overview,
      }));
      
      res.json(formattedMovies);
    } catch (error) {
      console.error("Popular movies error:", error);
      res.status(500).json({ error: "Failed to fetch popular movies" });
    }
  });

  // Get top rated movies
  app.get("/api/movies/top-rated", async (req, res) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const movies = await getTopRatedMovies(page);
      
      const formattedMovies = movies.map((movie) => ({
        id: movie.id.toString(),
        tmdbId: movie.id,
        title: movie.title,
        posterUrl: getPosterUrl(movie.poster_path),
        backdropUrl: getBackdropUrl(movie.backdrop_path),
        rating: movie.vote_average,
        year: movie.release_date ? new Date(movie.release_date).getFullYear() : null,
        overview: movie.overview,
      }));
      
      res.json(formattedMovies);
    } catch (error) {
      console.error("Top rated movies error:", error);
      res.status(500).json({ error: "Failed to fetch top rated movies" });
    }
  });

  // Get now playing movies
  app.get("/api/movies/now-playing", async (req, res) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const movies = await getNowPlayingMovies(page);
      
      const formattedMovies = movies.map((movie) => ({
        id: movie.id.toString(),
        tmdbId: movie.id,
        title: movie.title,
        posterUrl: getPosterUrl(movie.poster_path),
        backdropUrl: getBackdropUrl(movie.backdrop_path),
        rating: movie.vote_average,
        year: movie.release_date ? new Date(movie.release_date).getFullYear() : null,
        overview: movie.overview,
      }));
      
      res.json(formattedMovies);
    } catch (error) {
      console.error("Now playing movies error:", error);
      res.status(500).json({ error: "Failed to fetch now playing movies" });
    }
  });

  // Get movie details
  app.get("/api/movies/:id", async (req, res) => {
    try {
      const movieId = parseInt(req.params.id);
      
      if (isNaN(movieId)) {
        return res.status(400).json({ error: "Invalid movie ID" });
      }
      
      const movie = await getMovieDetails(movieId);
      const director = movie.credits?.crew.find((person) => person.job === "Director");
      const cast = movie.credits?.cast.slice(0, 10) || [];
      
      const formattedMovie = {
        id: movie.id.toString(),
        tmdbId: movie.id,
        title: movie.title || "Unknown Title",
        posterUrl: getPosterUrl(movie.poster_path, "w780"),
        backdropUrl: getBackdropUrl(movie.backdrop_path, "original"),
        rating: movie.vote_average || 0,
        year: movie.release_date ? new Date(movie.release_date).getFullYear() : null,
        overview: movie.overview || "No description available.",
        runtime: movie.runtime || 0,
        genres: movie.genres?.map((g) => g.name) || [],
        director: director?.name || "Unknown",
        cast: cast.map((c) => c.name),
        imdbId: movie.external_ids?.imdb_id || null,
      };
      
      res.json(formattedMovie);
    } catch (error) {
      console.error("Movie details error:", error);
      if (error instanceof Error && error.message.includes('timeout')) {
        return res.status(504).json({ error: "TMDb service timeout" });
      }
      res.status(502).json({ error: "Failed to fetch movie details from TMDb" });
    }
  });

  // Get movie recommendations
  app.get("/api/movies/:id/recommendations", async (req, res) => {
    try {
      const movieId = parseInt(req.params.id);
      
      if (isNaN(movieId)) {
        return res.status(400).json({ error: "Invalid movie ID" });
      }
      
      let movies = await getMovieRecommendations(movieId);
      
      // If no recommendations, try similar movies
      if (movies.length === 0) {
        movies = await getSimilarMovies(movieId);
      }
      
      const formattedMovies = movies.slice(0, 12).map((movie) => ({
        id: movie.id.toString(),
        tmdbId: movie.id,
        title: movie.title,
        posterUrl: getPosterUrl(movie.poster_path),
        backdropUrl: getBackdropUrl(movie.backdrop_path),
        rating: movie.vote_average,
        year: movie.release_date ? new Date(movie.release_date).getFullYear() : null,
        overview: movie.overview,
      }));
      
      res.json(formattedMovies);
    } catch (error) {
      console.error("Recommendations error:", error);
      res.status(500).json({ error: "Failed to fetch recommendations" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
