import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex justify-between items-center">
      
      <Link
        to="/"
        className="text-3xl font-bold text-amber-400"
      >
        PizzaGo 🍕
      </Link>

      <div className="flex gap-3 flex-wrap items-center">
        {!isAuthenticated ? (
          <>
            <Link to="/login" className="btn-primary">
              Login
            </Link>

            <Link to="/register" className="btn-gold">
              Register
            </Link>
          </>
        ) : (
          <>
            <Link to="/customize" className="btn-danger">
              Build Pizza
            </Link>

            <Link to="/cart" className="btn-primary">
              Cart 🛒
            </Link>

            <Link to="/orders" className="btn-primary">
              Orders
            </Link>

            {user?.role === "admin" && (
              <Link to="/admin" className="btn-gold">
                Admin
              </Link>
            )}

            <span className="text-white font-semibold">
              {user?.name}
            </span>

            <button
              onClick={handleLogout}
              className="btn-danger"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}