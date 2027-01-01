import { useOutletContext } from "react-router-dom";
import MovieCard from "../components/MovieCard.jsx";

function Home() {
  const { search, movies, loading, error } = useOutletContext();

  if (!search) return <p>Search for a movie to get started</p>;
  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="movies-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
}

export default Home;