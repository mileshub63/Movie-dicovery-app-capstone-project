import { Link } from "react-router-dom";
import "./App.css";
import FavoriteButton from "./FavoriteButton";

function MovieCard({ movie }) {
  const image = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

    return (
    <div className="movie-card">

      <Link to={`/movie/${movie.id}`}>
        <img src={image} alt={movie.title} />

        <h3>{movie.title}</h3>

        <p>⭐ {movie.vote_average}</p>
      </Link>

      <FavoriteButton movie={movie} />

    </div>
  );
}

export default MovieCard;