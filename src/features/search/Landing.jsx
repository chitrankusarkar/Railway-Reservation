import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import TrainAnimationBG from "../../components/TrainAnimation.jsx";
import Select from "../../components/ui/Select.jsx";
import { MapPin, Calendar, Search, LogIn } from "lucide-react";
import { STATIONS } from "../../lib/mockTrains.js";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Landing(){
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [source, setSource] = useState("");
  const [dest, setDest] = useState("");
  const [date, setDate] = useState("");

  const handleSearch = () => {
    if (!source || !dest || !date) {
      alert("Please select Source, Destination and Date before searching.");
      return;
    }
    navigate(`/search?source=${source}&destination=${dest}&date=${date}`);
  };

  return (
    <div className="relative min-h-[80vh] flex items-center">
      <TrainAnimationBG />

      <div className="relative z-10 max-w-6xl mx-auto px-4 w-full grid md:grid-cols-2 gap-6">

        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-black leading-tight">Welcome aboard 🚆</h1>
          <p className="text-slate-600 mt-3 text-lg">Fast, simple & hassle-free Railway Reservation.</p>

          <div className="mt-6 flex flex-wrap gap-3">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-black flex items-center gap-2"
                >
                  <LogIn className="w-4 h-4"/> Login
                </Link>

                <Link
                  to="/register"
                  className="px-4 py-2 rounded-xl border hover:bg-slate-50"
                >
                  Create account
                </Link>
              </>
            ) : (
              <>
                <div className="text-lg font-semibold">
                  Welcome, <span className="font-bold">
                    {user.name.split(" ")[0]} {user.name.split(" ")[1] || ""}
                  </span> 😊
                </div>

                <Link
                  to="/my-bookings"
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-black"
                >
                  Dashboard
                </Link>

                <button
                  onClick={logout}
                  className="px-4 py-2 rounded-xl border hover:bg-slate-50"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>

        {/* SEARCH PANEL */}
        <div className="bg-white/70 backdrop-blur rounded-2xl p-5 border shadow-sm">
          <h3 className="font-semibold mb-3 flex items-center gap-2"><Search className="w-4 h-4"/> Search Trains</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Select value={source} setValue={setSource} label="Source" options={STATIONS} icon={<MapPin className="w-4 h-4"/>} />
            <Select value={dest} setValue={setDest} label="Destination" options={STATIONS} icon={<MapPin className="w-4 h-4"/>} />

            <div className="md:col-span-2">
              <label className="text-xs text-slate-500">Journey Date</label>
              <div className="flex items-center gap-2 border rounded-xl px-3 py-2">
                <Calendar className="w-4 h-4"/>
                <input
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  className="bg-transparent outline-none flex-1"
                  value={date}
                  onChange={(e)=>setDate(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Required Field Validated Search */}
          <button
            onClick={handleSearch}
            className="mt-4 w-full px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-black flex items-center justify-center gap-2"
          >
            Search
          </button>

        </div>
      </div>
    </div>
  );
}
