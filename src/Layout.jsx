import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import "./Layout.css";

// Wraps the browsing pages (Home, Search, Genre, Movie details,
// Favorites, Profile, Admin) with the category sidebar. Auth pages
// (login/signup/etc.) render outside this layout since they're
// full-bleed forms, not browsing screens.
function Layout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
