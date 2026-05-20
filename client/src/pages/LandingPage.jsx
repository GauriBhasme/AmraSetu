import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function LandingPage() {
  const { isAuthenticated } = useAuth();

  return (
    <main className="home-page">
      <section className="home-hero">
        <div>
          <p className="eyebrow">AmraSetu</p>
          <h1>City services, complaints, schemes, and updates in one place.</h1>
          <p>
            A Supabase-powered civic assistant for Amravati with secure auth, user profiles, and
            protected data access.
          </p>
          <div className="button-row">
            <Link className="primary-link" to={isAuthenticated ? "/dashboard" : "/register"}>
              {isAuthenticated ? "Open dashboard" : "Get started"}
            </Link>
            <Link className="secondary-link" to="/login">
              Log in
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default LandingPage;
