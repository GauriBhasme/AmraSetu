import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function Dashboard() {
  const { logout, profile, role, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/", { replace: true });
  };

  return (
    <main className="page-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Welcome {profile?.full_name || user?.email || "Guest"}</h1>
        </div>
        <nav>
          <Link to="/profile">Profile</Link>
          <button type="button" onClick={handleLogout}>
            Log out
          </button>
        </nav>
      </header>

      <section className="dashboard-grid">
        <article className="info-card">
          <h2>Auth status</h2>
          <p>Email: {user?.email || "Anonymous session"}</p>
          <p>Role: {role}</p>
          <p>Supabase user ID: {user?.id}</p>
        </article>
        <article className="info-card">
          <h2>Available APIs</h2>
          <p>Use authenticated requests with the Supabase access token.</p>
          <code>GET /api/complaints</code>
          <code>POST /api/feedback</code>
        </article>
      </section>
    </main>
  );
}

export default Dashboard;
