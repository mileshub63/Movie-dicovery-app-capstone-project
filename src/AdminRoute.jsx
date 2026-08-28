import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

function AdminRoute({ children }) {
  const { user, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>Loading...</h2>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        You don't have access to this page.
      </h2>
    );
  }

  return children;
}

export default AdminRoute;
