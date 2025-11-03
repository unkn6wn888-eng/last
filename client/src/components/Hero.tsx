import { Play, Info } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "wouter";

interface HeroProps {
  title: string;
  description: string;
  rating: number;
  year: number;
  genres: string[];
  backdropUrl: string;
  movieId: string;
}

export default function Hero({ title, description, rating, year, genres, backdropUrl, movieId }: HeroProps) {
  return (
    <div className="relative h-[600px] md:h-[700px] lg:h-[800px] w-full" data-testid="hero-section">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backdropUrl})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
      </div>

      <div className="relative h-full flex items-end pb-20 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" data-testid="text-hero-title">
              {title}
            </h1>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1 bg-primary/90 px-3 py-1 rounded-full">
                <span className="text-sm font-bold" data-testid="text-hero-rating">
                  IMDb {rating.toFixed(1)}/10
                </span>
              </div>
              <span className="text-sm text-foreground/80" data-testid="text-hero-year">
                {year}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {genres.map((genre) => (
                <span
                  key={genre}
                  className="text-xs px-3 py-1 bg-card/80 backdrop-blur-md rounded-full border border-border"
                  data-testid={`badge-genre-${genre.toLowerCase()}`}
                >
                  {genre}
                </span>
              ))}
            </div>

            <p className="text-sm md:text-base text-foreground/90 mb-8 line-clamp-3 max-w-xl" data-testid="text-hero-description">
              {description}
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href={`/movie/${movieId}`}>
                <Button size="lg" className="gap-2" data-testid="button-play">
                  <Play className="w-5 h-5 fill-current" />
                  Reproducir
                </Button>
              </Link>
              <Link href={`/movie/${movieId}`}>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 bg-card/60 backdrop-blur-md border-border"
                  data-testid="button-more-info"
                >
                  <Info className="w-5 h-5" />
                  Más información
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
