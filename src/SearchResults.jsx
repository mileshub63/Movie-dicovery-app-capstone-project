import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { searchMovies } from "./movieApi";

import MovieCard from "./MovieCard";

function SearchResults() {
  const [params] = useSearchParams();
  const query = params.get("query");

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function search() {
      if (!query) {
        setMovies([]);
        return;
      }

      setLoading(true);
      setError("");

      try {
        const data = await searchMovies(query);
        setMovies(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    search();
  }, [query]);

  if (!query) {
    return <h2 style={{ padding: "30px" }}>Search for a movie above.</h2>;
  }

  if (loading) {
    return <h2 style={{ padding: "30px" }}>Searching for "{query}"...</h2>;
  }

  if (error) {
    return <h2 style={{ padding: "30px" }}>{error}</h2>;
  }

  if (movies.length === 0) {
    return (
      <h2 style={{ padding: "30px" }}>No results found for "{query}".</h2>
    );
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default SearchResults;
