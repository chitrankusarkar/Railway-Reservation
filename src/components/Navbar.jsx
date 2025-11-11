import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Train, LogIn, LogOut, UserRound } from "lucide-react";
import { useAuth } from "../features/auth/AuthContext.jsx";

export default function Navbar(){
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="w-full sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <Train className="w-6 h-6" />
          <span>RailReserve</span>
        </Link>

        {/* Right Side Auth Controls */}
        {!user ? (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="px-3 py-1.5 rounded-lg border flex items-center gap-2 hover:bg-slate-50"
            >
              <LogIn className="w-4 h-4" /> Login
            </Link>

            <Link
              to="/register"
              className="px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-black"
            >
              Register
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/my-bookings"
              className="px-3 py-1.5 rounded-lg border flex items-center gap-2 hover:bg-slate-50"
            >
              <UserRound className="w-4 h-4" /> Dashboard
            </Link>

            <button
              onClick={() => { logout(); navigate("/"); }}
              className="px-3 py-1.5 rounded-lg border flex items-center gap-2 hover:bg-slate-50"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
