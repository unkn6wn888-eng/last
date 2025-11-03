import Hero from "../Hero";
import backdrop from "@assets/generated_images/Fantasy_backdrop_landscape_34e10f00.png";

export default function HeroExample() {
  return (
    <Hero
      title="Kingdom of Legends"
      description="In a world where magic and destiny intertwine, a young hero must rise to save the realm from an ancient evil that threatens to consume everything."
      rating={8.7}
      year={2024}
      genres={["Fantasy", "Adventure", "Action"]}
      backdropUrl={backdrop}
      movieId="hero-movie"
    />
  );
}
