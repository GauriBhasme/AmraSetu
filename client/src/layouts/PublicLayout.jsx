import { Link, Outlet } from "react-router-dom";
import Footer from "../components/Footer";

function PublicLayout() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-950">
      <header className="sticky top-0 z-40 border-b border-orange-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-xl font-black tracking-tight">
            Amra<span className="text-orange-600">Setu</span>
          </Link>
          <nav className="hidden items-center gap-5 text-sm font-bold text-gray-600 md:flex">
            <Link to="/schemes" className="hover:text-orange-600">Schemes</Link>
            <Link to="/offices" className="hover:text-orange-600">Offices</Link>
            <Link to="/complaints/create" className="hover:text-orange-600">Complaints</Link>
            <Link to="/help" className="hover:text-orange-600">Help</Link>
          </nav>
          <Link to="/login" className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-black text-white">
            Login
          </Link>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default PublicLayout;
