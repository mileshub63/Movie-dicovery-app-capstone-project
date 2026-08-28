
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  getMovieDetails,
  getMovieCredits,
  getSimilarMovies,
  getMovieVideos,
} from "./movieApi";

import MovieCard from "./MovieCard";
import FavoriteButton from "./FavoriteButton";
import "./App.css";


function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [similar, setSimilar] = useState([]);
  const [trailer, setTrailer] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMovie() {
      try {
        const [movieData, creditsData, similarData, videosData] =
          await Promise.all([
            getMovieDetails(id),
            getMovieCredits(id),
            getSimilarMovies(id),
            getMovieVideos(id),
          ]);

        setMovie(movieData);
        setCast(creditsData.cast.slice(0, 10));
        setSimilar(similarData);

        const trailerVideo = videosData.find(
          (video) => video.site === "YouTube" && video.type === "Trailer"
        );
        setTrailer(trailerVideo || null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadMovie();
  }, [id]);

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>{error}</h2>;

  return (
    <div className="details-container">

      <div className="movie-header">

        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />

        <div className="movie-info">

          <h1>{movie.title}</h1>

          <p>{movie.overview}</p>

          <p>
            <strong>Release Date:</strong>{" "}
            {movie.release_date}
          </p>

          <p>
            <strong>Runtime:</strong>{" "}
            {movie.runtime} mins
          </p>

          <p>
            <strong>Rating:</strong>{" "}
            ⭐ {movie.vote_average}
          </p>

          <p>
            <strong>Genres:</strong>{" "}
            {movie.genres.map((g) => g.name).join(", ")}
          </p>

          <FavoriteButton movie={movie} />

        </div>

      </div>

      <section>

        <h2>Cast</h2>

        <div className="cast-grid">

          {cast.map((actor) => (
            <div key={actor.id} className="actor">

              <img
                src={
                  actor.profile_path
                    ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
                    : "https://via.placeholder.com/200x300?text=No+Image"
                }
                alt={actor.name}
              />

              <p>{actor.name}</p>

              <small>{actor.character}</small>

            </div>
          ))}

        </div>

      </section>

      <section>
        <h2>Official Trailer</h2>

         {
         trailer && (
         <iframe
          width="100%"
          height="500"
          src={`https://www.youtube.com/embed/${trailer.key}`}
          title={movie.title}
         />
       )
      }
      </section>

      <section>

        <h2>Similar Movies</h2>

        <div className="movie-grid">

          {similar.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
            />
          ))}

        </div>

      </section>

    </div>
  );
}

export default MovieDetails;
