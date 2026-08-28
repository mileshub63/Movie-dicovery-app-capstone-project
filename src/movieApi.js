const API_KEY = import.meta.env.VITE_API_KEY;

const BASE_URL = "https://api.themoviedb.org/3";

const options = {
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

// Trending Movies
export async function getTrendingMovies() {
  const response = await fetch(
    `${BASE_URL}/trending/movie/week`,
    options
  );

  if (!response.ok) {
    throw new Error("Failed to fetch trending movies.");
  }

  const data = await response.json();

  return data.results;
}

// Popular Movies
export async function getPopularMovies() {
  const response = await fetch(
    `${BASE_URL}/movie/popular`,
    options
  );

  if (!response.ok) {
    throw new Error("Failed to fetch popular movies.");
  }

  const data = await response.json();

  return data.results;
}

// Search Movies
export async function searchMovies(query) {
  const response = await fetch(
    `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}`,
    options
  );

  if (!response.ok) {
    throw new Error("Search failed.");
  }

  const data = await response.json();

  return data.results;
}

// Movie Details
export async function getMovieDetails(id) {
  const response = await fetch(
    `${BASE_URL}/movie/${id}`,
    options
  );

  if (!response.ok) {
    throw new Error("Unable to fetch movie.");
  }

  return response.json();
}

// Movie Cast
export async function getMovieCredits(id) {
  const response = await fetch(
    `${BASE_URL}/movie/${id}/credits`,
    options
  );

  if (!response.ok) {
    throw new Error("Failed to fetch cast.");
  }

  return response.json();
}

// Similar Movies
export async function getSimilarMovies(id) {
  const response = await fetch(
    `${BASE_URL}/movie/${id}/similar`,
    options
  );

  if (!response.ok) {
    throw new Error("Failed to fetch similar movies.");
  }

  const data = await response.json();

  return data.results;
}

// Movie Trailers/Videos
export async function getMovieVideos(id) {
  const response = await fetch(
    `${BASE_URL}/movie/${id}/videos`,
    options
  );

  if (!response.ok) {
    throw new Error("Failed to fetch videos.");
  }

  const data = await response.json();

  return data.results;
}

// Movies by Genre (used by the sidebar categories)
export async function getMoviesByGenre(genreId) {
  const response = await fetch(
    `${BASE_URL}/discover/movie?with_genres=${genreId}&sort_by=popularity.desc`,
    options
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movies for this category.");
  }

  const data = await response.json();

  return data.results;
}

