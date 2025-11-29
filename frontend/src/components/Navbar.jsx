import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, Heart, Home } from "lucide-react";
import { getCurrentUser, logout } from "../services/auth";
import { Brain } from "lucide-react"; // optional icon


export default function Navbar() {
  const [open, setOpen] = useState(false);
  const user = getCurrentUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-orange-600 tracking-wide"
        >
          Food<span className="text-gray-800">Companion</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-gray-700 font-medium">

          <Link
            to="/"
            className="hover:text-orange-600 flex items-center gap-1 transition"
          >
            <Home size={18} /> Home
          </Link>

         <Link
  to="/ai"
  className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
>
  AI Chef
</Link>



          {user && (
            <Link
              to="/favorites"
              className="hover:text-orange-600 flex items-center gap-1 transition"
            >
              <Heart size={18} /> Favorites
            </Link>
          )}

          {!user && (
            <>
              <Link
                to="/login"
                className="hover:text-orange-600 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="hover:text-orange-600 transition"
              >
                Register
              </Link>
            </>
          )}

          {user && (
            <button
              onClick={handleLogout}
              className="bg-orange-600 text-white px-4 py-1.5 rounded-lg hover:bg-orange-700 transition shadow-sm"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 pb-4 flex flex-col gap-3 text-gray-700 font-medium">

          <Link
            to="/"
            className="py-2 border-b border-gray-100"
            onClick={() => setOpen(false)}
          >
            Home
          </Link>

          {user && (
            <Link
              to="/favorites"
              className="py-2 border-b border-gray-100"
              onClick={() => setOpen(false)}
            >
              Favorites
            </Link>
          )}

          {!user && (
            <>
              <Link
                to="/login"
                className="py-2 border-b border-gray-100"
                onClick={() => setOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="py-2 border-b border-gray-100"
                onClick={() => setOpen(false)}
              >
                Register
              </Link>
            </>
          )}

          {user && (
            <button
              onClick={() => {
                handleLogout();
                setOpen(false);
              }}
              className="mt-2 bg-orange-600 text-white w-full py-2 rounded-lg hover:bg-orange-700 shadow-sm transition"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
