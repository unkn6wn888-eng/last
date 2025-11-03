import MovieCarousel from "../MovieCarousel";
import poster1 from "@assets/generated_images/Action_thriller_movie_poster_476e4c40.png";
import poster2 from "@assets/generated_images/Sci-fi_adventure_poster_c7e9264e.png";
import poster3 from "@assets/generated_images/Romantic_drama_poster_e84b3790.png";
import poster4 from "@assets/generated_images/Horror_thriller_poster_f1ce5d25.png";

export default function MovieCarouselExample() {
  const mockMovies = [
    {
      id: "1",
      title: "Dark Vengeance",
      posterUrl: poster1,
      rating: 8.5,
      year: 2024,
      imdbId: "tt1234567",
    },
    {
      id: "2",
      title: "Cosmic Journey",
      posterUrl: poster2,
      rating: 7.8,
      year: 2024,
      imdbId: "tt1234568",
    },
    {
      id: "3",
      title: "Love in Paris",
      posterUrl: poster3,
      rating: 8.2,
      year: 2023,
      imdbId: "tt1234569",
    },
    {
      id: "4",
      title: "The Haunting",
      posterUrl: poster4,
      rating: 7.5,
      year: 2024,
      imdbId: "tt1234570",
    },
    {
      id: "5",
      title: "Dark Vengeance 2",
      posterUrl: poster1,
      rating: 8.3,
      year: 2024,
      imdbId: "tt1234571",
    },
  ];

  return <MovieCarousel title="Trending Now" movies={mockMovies} />;
}
