import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaBolt,
  FaMountain,
  FaPalette,
  FaLaugh,
  FaGavel,
  FaVideo,
  FaTheaterMasks,
  FaUsers,
  FaHatWizard,
  FaGhost,
  FaMusic,
  FaHeart,
  FaRocket,
  FaSkullCrossbones,
  FaShieldAlt,
} from "react-icons/fa";
import { GENRES } from "./genres";
import "./Sidebar.css";

// Maps a genre id to an icon for the sidebar
const ICONS = {
  28: FaBolt, // Action
  12: FaMountain, // Adventure
  16: FaPalette, // Animation
  35: FaLaugh, // Comedy
  80: FaGavel, // Crime
  99: FaVideo, // Documentary
  18: FaTheaterMasks, // Drama
  10751: FaUsers, // Family
  14: FaHatWizard, // Fantasy
  27: FaGhost, // Horror
  10402: FaMusic, // Music
  10749: FaHeart, // Romance
  878: FaRocket, // Science Fiction
  53: FaSkullCrossbones, // Thriller
  10752: FaShieldAlt, // War
};

function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          "sidebar-link" + (isActive ? " active" : "")
        }
      >
        <FaHome className="sidebar-icon" />
        <span>Home</span>
      </NavLink>

      <p className="sidebar-heading">Categories</p>

      {GENRES.map((genre) => {
        const Icon = ICONS[genre.id];
        return (
          <NavLink
            key={genre.id}
            to={`/genre/${genre.id}`}
            className={({ isActive }) =>
              "sidebar-link" + (isActive ? " active" : "")
            }
          >
            <Icon className="sidebar-icon" />
            <span>{genre.name}</span>
          </NavLink>
        );
      })}
    </aside>
  );
}

export default Sidebar;
