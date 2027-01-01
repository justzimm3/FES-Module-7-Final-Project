import { useState } from "react";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  const [posterBroken, setPosterBroken] = useState(false);

  // OMDb uses the text "N/A" when it has no poster
  const hasPoster = movie.Poster !== "N/A" && !posterBroken;

  return (
    <Link to={`/movie/${movie.imdbID}`} className="movie-card">
      {hasPoster ? (
        <img
          className="movie-card__img"
          src={movie.Poster}
          alt={`${movie.Title} poster`}
          onError={() => setPosterBroken(true)}
        />
      ) : (
        <div className="movie-card__poster-placeholder">
          Movie Poster
          <br />
          Not Available
        </div>
      )}
      <h2 className="movie-card__title">{movie.Title}</h2>
      <p className="movie-card__year">{movie.Year}</p>
    </Link>
  );
}

export default MovieCard;