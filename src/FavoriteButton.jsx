import { useNavigate } from "react-router-dom";
import { useFavorites } from "./FavoritesContext";
import { useAuth } from "./AuthContext";

function FavoriteButton({ movie }) {
  const { user } = useAuth();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const navigate = useNavigate();

  const favorite = isFavorite(movie.id);

  const handleClick = () => {
    // Not logged in? Send them to log in instead of silently failing.
    if (!user) {
      navigate("/login");
      return;
    }

    if (favorite) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movie);
    }
  };

  return (
    <button className="favorite-btn" onClick={handleClick}>
      {favorite ? "❤️ Remove Favorite" : "🤍 Add Favorite"}
    </button>
  );
}

export default FavoriteButton;
