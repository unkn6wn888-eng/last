import { Star } from "lucide-react";
import { Link } from "wouter";

export interface Movie {
  id: string;
  title: string;
  posterUrl: string;
  backdropUrl?: string;
  rating: number;
  year: number | null;
  overview?: string;
  imdbId?: string;
}

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link href={`/movie/${movie.id}`} data-testid={`card-movie-${movie.id}`}>
      <div className="group relative cursor-pointer transition-transform duration-300 hover:scale-105 hover:z-10">
        <div className="aspect-poster rounded-md overflow-hidden bg-card">
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md flex flex-col justify-end p-4">
          <h3 className="text-sm md:text-base font-semibold text-white truncate" data-testid={`text-title-${movie.id}`}>
            {movie.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center gap-1 bg-primary/90 px-2 py-0.5 rounded-full">
              <Star className="w-3 h-3 fill-current text-primary-foreground" />
              <span className="text-xs font-bold text-primary-foreground" data-testid={`text-rating-${movie.id}`}>
                {movie.rating.toFixed(1)}
              </span>
            </div>
            {movie.year && (
              <span className="text-xs text-white/80" data-testid={`text-year-${movie.id}`}>
                {movie.year}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
