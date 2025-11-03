import { Search } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";

interface HeaderProps {
  onSearch?: (query: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [location, setLocation] = useLocation();

  useState(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch && searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  const scrollToSection = (sectionId: string) => {
    if (location !== "/") {
      // Navigate to home first, then set hash for Home to detect
      setLocation("/");
      // Set hash after navigation completes
      setTimeout(() => {
        window.location.hash = sectionId;
      }, 150);
    } else {
      // Already on home page, scroll directly
      const element = document.getElementById(sectionId);
      element?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-lg" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-8">
            <Link href="/" data-testid="link-home">
              <h1 className="text-2xl md:text-3xl font-bold text-primary cursor-pointer hover-elevate rounded-md px-2 py-1">
                MovieFlix
              </h1>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <button
                onClick={() => scrollToSection("inicio")}
                className="text-sm font-medium text-foreground/90 hover:text-foreground transition-colors cursor-pointer"
                data-testid="link-browse"
              >
                Inicio
              </button>
              <button
                onClick={() => scrollToSection("peliculas")}
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors cursor-pointer"
                data-testid="link-movies"
              >
                Películas
              </button>
              <button
                onClick={() => scrollToSection("popular")}
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors cursor-pointer"
                data-testid="link-popular"
              >
                Popular
              </button>
            </nav>
          </div>

          <form onSubmit={handleSearch} className="flex items-center">
            <div className="relative">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar películas..."
                className="w-48 md:w-64 bg-background/60 backdrop-blur-md border border-border rounded-md px-4 py-2 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
                data-testid="input-search"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            </div>
          </form>
        </div>
      </div>
    </header>
  );
}
