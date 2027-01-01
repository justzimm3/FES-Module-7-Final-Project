import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api.js";
import logo from "../assets/fes-logo.png";

function Nav({
  search,
  startSearch,
  setMovies,
  setTotalResults,
  setLoading,
  setError,
}) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // Fetch movies whenever there is a new search or page
  useEffect(() => {
    if (!search) return;

    let ignore = false; // true once a newer search has replaced this one

    async function fetchMovies() {
      try {
        const response = await fetch(
          `${API_URL}&type=movie&page=${search.page}&s=${encodeURIComponent(search.term)}`,
        );
        const data = await response.json();
        if (ignore) return;

        // OMDb sends Response: "False" plus an Error message when a search fails
        if (data.Response === "False") {
          setError(data.Error);
        } else {
          setMovies(data.Search);
          setTotalResults(Number(data.totalResults));
        }
      } catch {
        if (ignore) return;
        setError("Something went wrong. Please try again.");
      }
      setLoading(false);
    }

    fetchMovies();

    return () => {
      ignore = true;
    };
  }, [search, setMovies, setTotalResults, setLoading, setError]);

  function handleSubmit(event) {
    event.preventDefault(); // stop the form from reloading the page
    const term = query.trim();
    if (!term) return;
    startSearch(term, 1);
    navigate("/");
  }

  return (
    <nav className="nav">
      <div className="logo">
        <img src={logo} alt="" className="logo__img" />
        <div className="logo__title">
          <span>Simplified</span> Flix
        </div>
      </div>

      <form className="search-form" onSubmit={handleSubmit}>
        <div className="search-form__group">
          <input
            className="search-form__input"
            type="text"
            placeholder="Search movies..."
            aria-label="Search movies"
            required
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button
            className="search-form__button"
            type="submit"
            aria-label="Search"
          >
            <svg
              className="search-form__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
      </form>

      <button
        className="theme-toggle"
        type="button"
        aria-label="Toggle dark mode"
        onClick={() => document.body.classList.toggle("dark-theme")}
      >
        <i className="fa-solid fa-circle-half-stroke"></i>
      </button>
    </nav>
  );
}

export default Nav;