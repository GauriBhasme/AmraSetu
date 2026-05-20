import { Link, Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

function ProtectedLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-xl font-black">
            Amra<span className="text-orange-600">Setu</span>
          </Link>
          <nav className="hidden items-center gap-5 text-sm font-bold text-gray-600 md:flex">
            <Link to="/profile">Profile</Link>
            <Link to="/complaints/my-complaints">My Complaints</Link>
            <Link to="/notifications">Notifications</Link>
            <Link to="/feedback">Feedback</Link>
          </nav>
          <button type="button" onClick={logout} className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-black">
            Logout {user?.name ? `(${user.name})` : ""}
          </button>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default ProtectedLayout;
