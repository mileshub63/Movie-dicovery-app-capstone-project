import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { searchMovies } from "./movieApi";

import MovieCard from "./MovieCard";

function SearchResults() {
  const [params] = useSearchParams();

  const query = params.get("query");

  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function search() {
      if (!query) return;

      const data = await searchMovies(query);

      setMovies(data);
    }

    search();
  }, [query]);

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
        />
      ))}
    </div>
  );
}

export default SearchResults;