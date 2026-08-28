import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMoviesByGenre } from "./movieApi";
import { GENRES } from "./genres";
import MovieCard from "./MovieCard";

function GenreResults() {
  const { id } = useParams();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const genre = GENRES.find((g) => String(g.id) === id);

  useEffect(() => {
    async function loadGenre() {
      setLoading(true);
      setError("");

      try {
        const data = await getMoviesByGenre(id);
        setMovies(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadGenre();
  }, [id]);

  if (loading) {
    return (
      <h2 style={{ padding: "30px" }}>
        Loading {genre ? genre.name.toLowerCase() : ""} movies...
      </h2>
    );
  }

  if (error) {
    return <h2 style={{ padding: "30px" }}>{error}</h2>;
  }

  return (
    <div>
      <h1 style={{ padding: "30px 30px 0", color: "var(--text)" }}>
        {genre ? genre.name : "Movies"}
      </h1>

      {movies.length === 0 ? (
        <h2 style={{ padding: "30px" }}>No movies found in this category.</h2>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default GenreResults;
