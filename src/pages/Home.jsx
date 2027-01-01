import { useOutletContext } from "react-router-dom";
import MovieCard from "../components/MovieCard.jsx";

function sortMovies(movies, sort) {
  // Copy the array first, because .sort() changes the original
  const sorted = [...movies];

  switch (sort) {
    case "a-z":
      return sorted.sort((a, b) => a.Title.localeCompare(b.Title));
    case "z-a":
      return sorted.sort((a, b) => b.Title.localeCompare(a.Title));
    case "newest":
      return sorted.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
    case "oldest":
      return sorted.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
    default:
      return sorted;
  }
}

function Home() {
  const {
    search,
    movies,
    totalResults,
    loading,
    error,
    sort,
    setSort,
  } = useOutletContext();

  const showMovies = search && !loading && !error;
  const firstResult = search ? (search.page - 1) * 10 + 1 : 0;
  const lastResult = firstResult + movies.length - 1;

  return (
    <>
      <div className="controls">
        {search ? (
          <p>
            <span>Showing: </span>
            {search.term}
            {showMovies && (
              <>
                <br />
                Displaying results {firstResult}-{lastResult} of {totalResults}
              </>
            )}
          </p>
        ) : (
          <p>Search for a movie to get started</p>
        )}

        <div>
          <label htmlFor="sortSelect">Sort:</label>
          <select
            id="sortSelect"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="default">Default</option>
            <option value="a-z">A - Z</option>
            <option value="z-a">Z - A</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>

      {loading && <p className="message">Loading...</p>}
      {error && <p className="message">{error}</p>}

      <div className="movies-grid">
        {showMovies &&
          sortMovies(movies, sort).map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
      </div>
    </>
  );
}

export default Home;