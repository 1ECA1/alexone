import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { API_BASE_URL, getAdminToken } from "./adminApi";
import "./admin.css";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (getAdminToken()) return <Navigate to="/admin" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await response.json();
      if (!response.ok || !data.success || !data.token) {
        throw new Error(data.message || "Unable to sign in. Check your details.");
      }

      sessionStorage.setItem("alexonetech_admin_token", data.token);
      sessionStorage.setItem("alexonetech_admin_email", data.admin?.email || email.trim());
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin-auth-page">
      <div className="admin-auth-top">
        <Link to="/" className="admin-back-link"><ArrowLeft size={17} /> Back to portfolio</Link>
        <span className="admin-brand">ALEXONE<span>TECH</span></span>
      </div>

      <main className="admin-auth-card">
        <div className="admin-auth-icon"><LockKeyhole size={23} /></div>
        <p className="admin-eyebrow">PRIVATE ADMIN AREA</p>
        <h1>Welcome back</h1>
        <p className="admin-muted">Sign in to manage your portfolio projects.</p>

        <form onSubmit={handleSubmit} className="admin-form admin-login-form">
          <label>
            Email address
            <span className="admin-input-wrap">
              <Mail size={17} />
              <input
                type="email"
                autoComplete="username"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </span>
          </label>

          <label>
            Password
            <span className="admin-input-wrap">
              <LockKeyhole size={17} />
              <input
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                type="button"
                className="admin-password-toggle"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </span>
          </label>

          {error && <div className="admin-alert admin-alert-error">{error}</div>}
          <button className="admin-primary-btn admin-full-btn" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign in to dashboard"}
          </button>
        </form>
        <p className="admin-auth-footnote">Access is restricted to the portfolio administrator.</p>
      </main>
    </div>
  );
}
