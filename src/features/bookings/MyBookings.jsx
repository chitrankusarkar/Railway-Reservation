import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout.jsx";
import SearchPage from "../search/SearchPage.jsx";
import { useAuth } from "../auth/AuthContext.jsx";

export default function MyBookings() {
  const { user } = useAuth();
  const [view, setView] = useState("search"); // "search" or "bookings"

  const bookings = (JSON.parse(localStorage.getItem("rrs_bookings") || "[]") || [])
    .filter(b => b.userId === user?.id);

  return (
    <DashboardLayout>
      <div className="rounded-2xl border p-5 bg-white">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg">
            {view === "search" ? "Search Trains" : "My Bookings"}
          </h3>
          <div className="flex gap-2">
            <button
              onClick={() => setView("search")}
              className={`px-4 py-1.5 rounded-lg border text-sm ${
                view === "search" ? "bg-slate-900 text-white" : "hover:bg-slate-50"
              }`}
            >
              Search Trains
            </button>
            <button
              onClick={() => setView("bookings")}
              className={`px-4 py-1.5 rounded-lg border text-sm ${
                view === "bookings" ? "bg-slate-900 text-white" : "hover:bg-slate-50"
              }`}
            >
              My Bookings
            </button>
          </div>
        </div>

        {/* BODY CONTENT SWITCH */}
        {view === "search" && (
          <div className="pt-2">
            <SearchPage embedded />
          </div>
        )}

        {view === "bookings" && (
          <div className="grid gap-3">
            {bookings.length === 0 && (
              <p className="text-sm text-slate-600">No bookings yet.</p>
            )}

            {bookings.map(b => (
              <div key={b.pnr} className="rounded-xl border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">
                      {b.trainName} <span className="text-slate-500 font-normal">({b.trainId})</span>
                    </div>
                    <div className="text-sm text-slate-600">
                      {b.source} → {b.destination} · {b.depart} - {b.arrive}
                    </div>
                    <div className="text-sm text-slate-600">
                      PNR: <span className="font-medium">{b.pnr}</span> · Class: {b.cls} · Date: {b.date}
                    </div>
                    <div className="text-sm text-slate-600">
                      Passengers: {b.passengers.length} · Total: ₹{b.total}
                    </div>
                  </div>

                  <a
                    href={`ticket_${b.pnr}.pdf`}
                    download
                    className="px-3 py-1.5 rounded-lg border hover:bg-slate-50 text-sm"
                  >
                    Download PDF
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
