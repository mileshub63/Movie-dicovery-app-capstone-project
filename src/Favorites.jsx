import { useFavorites } from "./FavoritesContext";
import MovieCard from "./MovieCard";

function Favorites() {
  const { favorites, loading } = useFavorites();

  if (loading) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Loading your favorites...
      </h2>
    );
  }

  if (favorites.length === 0) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        No favorite movies yet.
      </h2>
    );
  }

  return (
    <div className="movie-grid">
      {favorites.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default Favorites;
