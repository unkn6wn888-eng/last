import MovieCard from "../MovieCard";
import poster1 from "@assets/generated_images/Action_thriller_movie_poster_476e4c40.png";

export default function MovieCardExample() {
  const mockMovie = {
    id: "1",
    title: "Dark Vengeance",
    posterUrl: poster1,
    rating: 8.5,
    year: 2024,
    imdbId: "tt1234567",
  };

  return (
    <div className="w-48">
      <MovieCard movie={mockMovie} />
    </div>
  );
}
