import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API_URL } from "../api.js";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");
  const [posterBroken, setPosterBroken] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    async function fetchMovie() {
      try {
        const response = await fetch(`${API_URL}&i=${id}`);
        const data = await response.json();

        if (data.Response === "False") {
          setError(data.Error);
        } else {
          setMovie(data);
        }
      } catch {
        setError("Something went wrong. Please try again.");
      }
    }

    fetchMovie();
  }, [id]);

  return (
    <div className="movie-details__container">
      <div className="movie-details__back">
        <Link to="/" className="movie-details__back-link">
          <i className="fa-solid fa-arrow-left"></i> Back to movies
        </Link>
      </div>

      {error && <p>{error}</p>}

      {!movie && !error && <DetailsSkeleton />}

      {movie && (
        <div className="movie-details__content">
          <div className="movie-details__poster--wrapper">
            {movie.Poster !== "N/A" && !posterBroken ? (
              <img
                className="movie-details__poster"
                src={movie.Poster}
                alt={`${movie.Title} poster`}
                onError={() => setPosterBroken(true)}
              />
            ) : (
              <div className="movie-details__poster-placeholder">
                Movie Poster
                <br />
                Not Available
              </div>
            )}
            <div className="movie-details__info">
              <h1 className="movie-details__title">{movie.Title}</h1>
              <p className="movie-details__year">
                {movie.Year} · {movie.Rated} · {movie.Runtime}
              </p>
              <p className="movie-details__rating">
                IMDb rating: {movie.imdbRating}
              </p>
              <p className="movie-details__released">
                Released: {movie.Released}
              </p>
            </div>
          </div>

          <div className="movie-details__text--wrapper">
            <Detail title="Plot" text={movie.Plot} />
            <Detail title="Genre" text={movie.Genre} />
            <Detail title="Director" text={movie.Director} />
            <Detail title="Actors" text={movie.Actors} />
            <Detail title="Awards" text={movie.Awards} />
          </div>
        </div>
      )}
    </div>
  );
}

function Detail({ title, text }) {
  return (
    <div className="movie-details__detail">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="movie-details__content">
      <div className="movie-details__poster--wrapper">
        <div className="movie-details__poster--skeleton"></div>
        <div className="movie-details__info--skeleton">
          <div className="movie-details__title--skeleton"></div>
          <div className="movie-details__info-line--skeleton"></div>
          <div className="movie-details__info-line--skeleton"></div>
          <div className="movie-details__info-line--skeleton"></div>
        </div>
      </div>
      <div className="movie-details__text--wrapper">
        {Array.from({ length: 5 }, (_, index) => (
          <div className="movie-details__detail--skeleton" key={index}>
            <div className="movie-details__detail-title--skeleton"></div>
            <div className="movie-details__detail-text--skeleton"></div>
            <div className="movie-details__detail-text--skeleton"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieDetails;