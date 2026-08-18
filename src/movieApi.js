const API_KEY = import.meta.env.VITE_API_KEY;

const BASE_URL = "https://api.themoviedb.org/3";
console.log(API_KEY)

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

export async function getMovieVideos(id) {
  const response = await fetch(
    `${BASE_URL}/movie/${id}/videos`,
    options
  );

  const data = await response.json();

  return data.results;

  
}



// const [movieData, creditsData, similarData] = await Promise.all([
//   getMovieDetails(id),
//   getMovieCredits(id),
//   getSimilarMovies(id),
// ]);

