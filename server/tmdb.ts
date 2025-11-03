const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export interface TMDbMovie {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date: string;
  overview: string;
  genre_ids?: number[];
  genres?: { id: number; name: string }[];
}

export interface TMDbMovieDetails extends TMDbMovie {
  runtime: number;
  genres: { id: number; name: string }[];
  credits?: {
    cast: { id: number; name: string; character: string; profile_path: string | null }[];
    crew: { id: number; name: string; job: string; department: string }[];
  };
  external_ids?: {
    imdb_id: string | null;
  };
}

async function tmdbFetch(endpoint: string, params: Record<string, string> = {}) {
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  url.searchParams.append("api_key", TMDB_API_KEY!);
  
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000); // 10s timeout

  try {
    const response = await fetch(url.toString(), { signal: controller.signal });
    
    if (!response.ok) {
      throw new Error(`TMDb API error: ${response.status} ${response.statusText}`);
    }
    
    return response.json();
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('TMDb API timeout');
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

export async function searchMovies(query: string, page: number = 1) {
  const data = await tmdbFetch("/search/movie", {
    query,
    page: page.toString(),
    language: "es-ES",
  });
  
  return {
    results: data.results as TMDbMovie[],
    total_pages: data.total_pages,
    total_results: data.total_results,
  };
}

export async function getTrendingMovies(timeWindow: "day" | "week" = "week") {
  const data = await tmdbFetch(`/trending/movie/${timeWindow}`, {
    language: "es-ES",
  });
  
  return data.results as TMDbMovie[];
}

export async function getPopularMovies(page: number = 1) {
  const data = await tmdbFetch("/movie/popular", {
    page: page.toString(),
    language: "es-ES",
  });
  
  return data.results as TMDbMovie[];
}

export async function getTopRatedMovies(page: number = 1) {
  const data = await tmdbFetch("/movie/top_rated", {
    page: page.toString(),
    language: "es-ES",
  });
  
  return data.results as TMDbMovie[];
}

export async function getNowPlayingMovies(page: number = 1) {
  const data = await tmdbFetch("/movie/now_playing", {
    page: page.toString(),
    language: "es-ES",
  });
  
  return data.results as TMDbMovie[];
}

export async function getMovieDetails(movieId: number): Promise<TMDbMovieDetails> {
  const data = await tmdbFetch(`/movie/${movieId}`, {
    language: "es-ES",
    append_to_response: "credits,external_ids",
  });
  
  return data as TMDbMovieDetails;
}

export async function getMovieRecommendations(movieId: number) {
  const data = await tmdbFetch(`/movie/${movieId}/recommendations`, {
    language: "es-ES",
  });
  
  return data.results as TMDbMovie[];
}

export async function getSimilarMovies(movieId: number) {
  const data = await tmdbFetch(`/movie/${movieId}/similar`, {
    language: "es-ES",
  });
  
  return data.results as TMDbMovie[];
}

export function getPosterUrl(path: string | null, size: "w185" | "w342" | "w500" | "w780" | "original" = "w500"): string {
  if (!path) return "/placeholder-poster.png";
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

export function getBackdropUrl(path: string | null, size: "w300" | "w780" | "w1280" | "original" = "w1280"): string {
  if (!path) return "/placeholder-backdrop.png";
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}
