import { useOutletContext } from "react-router-dom";

function Home() {
  const { search, movies, loading, error } = useOutletContext();

  if (!search) return <p>Search for a movie to get started</p>;
  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {movies.map((movie) => (
        <li key={movie.imdbID}>{movie.Title}</li>
      ))}
    </ul>
  );
}

export default Home;