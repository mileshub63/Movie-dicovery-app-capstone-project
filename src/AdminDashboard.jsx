import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";
import { useAuth } from "./AuthContext";
import "./App.css";

function AdminDashboard() {
  const { user: currentUser } = useAuth();
  const [tab, setTab] = useState("users");

  return (
    <div className="details-container">
      <h1>🛠️ Admin Dashboard</h1>

      <div style={{ display: "flex", gap: "12px", margin: "20px 0" }}>
        <button
          className="login-btn"
          style={{ opacity: tab === "users" ? 1 : 0.5 }}
          onClick={() => setTab("users")}
        >
          Users
        </button>
        <button
          className="login-btn"
          style={{ opacity: tab === "favorites" ? 1 : 0.5 }}
          onClick={() => setTab("favorites")}
        >
          All Favorites
        </button>
      </div>

      {tab === "users" ? (
        <AdminUsers currentUserId={currentUser?.id} />
      ) : (
        <AdminFavorites />
      )}
    </div>
  );
}

function AdminUsers({ currentUserId }) {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const loadProfiles = async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("profiles")
      .select("id, username, avatar_url, role, updated_at")
      .order("updated_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setProfiles(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadProfiles();
  }, []);

  const toggleRole = async (profileRow) => {
    const nextRole = profileRow.role === "admin" ? "user" : "admin";

    // Don't let an admin accidentally demote themselves out of the panel
    if (profileRow.id === currentUserId && nextRole === "user") {
      const confirmed = window.confirm(
        "This will remove your own admin access. Continue?"
      );
      if (!confirmed) return;
    }

    setUpdatingId(profileRow.id);

    const { error } = await supabase
      .from("profiles")
      .update({ role: nextRole })
      .eq("id", profileRow.id);

    setUpdatingId(null);

    if (error) {
      alert(`Couldn't update role: ${error.message}`);
      return;
    }

    setProfiles((prev) =>
      prev.map((p) =>
        p.id === profileRow.id ? { ...p, role: nextRole } : p
      )
    );
  };

  if (loading) return <p>Loading users...</p>;
  if (error) return <p className="form-error">{error}</p>;

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ textAlign: "left", borderBottom: "1px solid #444" }}>
          <th style={{ padding: "8px" }}>Username</th>
          <th style={{ padding: "8px" }}>User ID</th>
          <th style={{ padding: "8px" }}>Role</th>
          <th style={{ padding: "8px" }}></th>
        </tr>
      </thead>
      <tbody>
        {profiles.map((p) => (
          <tr key={p.id} style={{ borderBottom: "1px solid #333" }}>
            <td style={{ padding: "8px" }}>{p.username || "—"}</td>
            <td style={{ padding: "8px", fontSize: "0.8rem", opacity: 0.7 }}>
              {p.id}
            </td>
            <td style={{ padding: "8px" }}>{p.role}</td>
            <td style={{ padding: "8px" }}>
              <button
                className="favorite-btn"
                disabled={updatingId === p.id}
                onClick={() => toggleRole(p)}
              >
                {p.role === "admin" ? "Demote to user" : "Promote to admin"}
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function AdminFavorites() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadFavorites = async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("favorites")
      .select("id, user_id, movie_id, movie_title, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setRows(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const deleteFavorite = async (row) => {
    const confirmed = window.confirm(`Remove "${row.movie_title}"?`);
    if (!confirmed) return;

    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("id", row.id);

    if (error) {
      alert(`Couldn't delete: ${error.message}`);
      return;
    }

    setRows((prev) => prev.filter((r) => r.id !== row.id));
  };

  if (loading) return <p>Loading favorites...</p>;
  if (error) return <p className="form-error">{error}</p>;
  if (rows.length === 0) return <p>No favorites yet.</p>;

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ textAlign: "left", borderBottom: "1px solid #444" }}>
          <th style={{ padding: "8px" }}>Movie</th>
          <th style={{ padding: "8px" }}>User ID</th>
          <th style={{ padding: "8px" }}></th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id} style={{ borderBottom: "1px solid #333" }}>
            <td style={{ padding: "8px" }}>{row.movie_title}</td>
            <td style={{ padding: "8px", fontSize: "0.8rem", opacity: 0.7 }}>
              {row.user_id}
            </td>
            <td style={{ padding: "8px" }}>
              <button
                className="favorite-btn"
                onClick={() => deleteFavorite(row)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default AdminDashboard;
