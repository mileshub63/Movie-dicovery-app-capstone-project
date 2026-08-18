import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "./lib/supabase";
import "./App.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setSent(true);
  };

  return (
    <div className="login-page">
      <div className="overlay" />

      <div className="login-card">
        <div className="logo">
          <h1>🎬 Movie Gallery</h1>
          <p>Reset your password.</p>
        </div>

        {sent ? (
          <p>Check your email for a password reset link.</p>
        ) : (
          <form onSubmit={handleSubmit}>
            {error && <p className="form-error">{error}</p>}

            <div className="input-group">
              <label>Email:</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button className="login-btn" type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send reset link"}
            </button>
          </form>
        )}

        <p className="signup">Remembered your password?</p>
        <Link className="signup-button" to="/login">
          Back to Login
        </Link>
      </div>
    </div>
  );
}

export default ForgotPassword;
