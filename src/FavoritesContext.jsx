import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { supabase } from "./lib/supabase";
import { useAuth } from "./AuthContext";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load this user's favorites from Supabase whenever they log in/out
  const loadFavorites = useCallback(async () => {
    if (!user) {
      setFavorites([]);
      return;
    }

    setLoading(true);

    const { data, error } = await supabase
      .from("favorites")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Failed to load favorites:", error.message);
    } else {
      setFavorites(
        data.map((row) => ({
          id: row.movie_id,
          title: row.movie_title,
          poster_path: row.poster_path,
          vote_average: row.vote_average,
        }))
      );
    }

    setLoading(false);
  }, [user]);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  const isFavorite = (id) => favorites.some((movie) => movie.id === id);

  // Add a movie (optimistic update, rolled back on failure)
  const addFavorite = async (movie) => {
    if (!user || isFavorite(movie.id)) return;

    setFavorites((prev) => [movie, ...prev]);

    const { error } = await supabase.from("favorites").insert({
      user_id: user.id,
      movie_id: movie.id,
      movie_title: movie.title,
      poster_path: movie.poster_path,
      vote_average: movie.vote_average,
    });

    if (error) {
      console.error("Failed to add favorite:", error.message);
      setFavorites((prev) => prev.filter((m) => m.id !== movie.id));
    }
  };

  // Remove a movie (optimistic update, rolled back on failure)
  const removeFavorite = async (id) => {
    if (!user) return;

    const previous = favorites;
    setFavorites((prev) => prev.filter((movie) => movie.id !== id));

    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("user_id", user.id)
      .eq("movie_id", id);

    if (error) {
      console.error("Failed to remove favorite:", error.message);
      setFavorites(previous);
    }
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        loading,
        addFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
