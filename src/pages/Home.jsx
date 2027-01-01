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
    startSearch,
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
  // 10 movies per page, and OMDb only allows up to page 100
  const totalPages = Math.min(Math.ceil(totalResults / 10), 100);

  function changePage(page) {
    startSearch(search.term, page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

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

      {error && <p className="message">{error}</p>}

      <div className="movies-grid">
        {loading &&
          Array.from({ length: 10 }, (_, index) => (
            <div className="movie-card--skeleton" key={index}>
              <div className="movie-card__img--skeleton"></div>
              <div className="movie-card__title--skeleton"></div>
              <div className="movie-card__year--skeleton"></div>
            </div>
          ))}

        {showMovies &&
          sortMovies(movies, sort).map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
      </div>
      
      {showMovies && totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination__button"
            type="button"
            aria-label="Previous page"
            disabled={search.page === 1}
            onClick={() => changePage(search.page - 1)}
          >
            <i className="fa-solid fa-angle-left"></i>
          </button>
          <p className="pagination__info">
            Page {search.page} of {totalPages}
          </p>
          <button
            className="pagination__button"
            type="button"
            aria-label="Next page"
            disabled={search.page === totalPages}
            onClick={() => changePage(search.page + 1)}
          >
            <i className="fa-solid fa-angle-right"></i>
          </button>
        </div>
      )}
    </>
  );
}

export default Home;