import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import MovieCard, { type Movie } from "./MovieCard";
import { Button } from "./ui/button";

interface MovieCarouselProps {
  title: string;
  movies: Movie[];
}

export default function MovieCarousel({ title, movies }: MovieCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -600 : 600;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      
      setTimeout(() => {
        checkArrows();
      }, 300);
    }
  };

  const checkArrows = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    checkArrows();
  }, [movies]);

  return (
    <div className="relative group" data-testid={`carousel-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <h2 className="text-xl md:text-2xl font-semibold mb-4 px-4 md:px-8 lg:px-12">
        {title}
      </h2>
      
      <div className="relative px-4 md:px-8 lg:px-12">
        {showLeftArrow && (
          <Button
            size="lg"
            variant="ghost"
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10 bg-background/90 backdrop-blur-md hover:bg-background hover:scale-110 transition-all opacity-60 hover:opacity-100 h-24 w-12 rounded-md shadow-lg"
            onClick={() => scroll("left")}
            data-testid="button-carousel-left"
          >
            <ChevronLeft className="w-8 h-8" />
          </Button>
        )}
        
        <div
          ref={scrollContainerRef}
          className={`flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          onScroll={checkArrows}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {movies.map((movie) => (
            <div key={movie.id} className="flex-shrink-0 w-36 sm:w-44 md:w-48">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>

        {showRightArrow && (
          <Button
            size="lg"
            variant="ghost"
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 bg-background/90 backdrop-blur-md hover:bg-background hover:scale-110 transition-all opacity-60 hover:opacity-100 h-24 w-12 rounded-md shadow-lg"
            onClick={() => scroll("right")}
            data-testid="button-carousel-right"
          >
            <ChevronRight className="w-8 h-8" />
          </Button>
        )}
      </div>
    </div>
  );
}
