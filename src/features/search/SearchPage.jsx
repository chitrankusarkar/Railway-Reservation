import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Select from "../../components/ui/Select.jsx";
import Toast from "../../components/ui/Toast.jsx";
import { Calendar, Search } from "lucide-react";
import { STATIONS, HARD_TRAINS } from "../../lib/mockTrains.js";
import { useAuth } from "../auth/AuthContext.jsx";

export default function SearchPage({ embedded = false }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const [source, setSource] = useState(params.get("source") || "");
  const [dest, setDest] = useState(params.get("destination") || "");
  const [date, setDate] = useState(params.get("date") || "");
  const [q, setQ] = useState(params.get("q") || "");

  const [toast, setToast] = useState({ show:false, msg:"", type:"error" });
  const showToast = (msg) => {
    setToast({ show:true, msg, type:"error" });
    setTimeout(() => setToast({ show:false, msg:"", type:"error" }), 2000);
  };

  const results = useMemo(() => {
    let list = HARD_TRAINS;

    if (source) list = list.filter(t => t.source === source);
    if (dest) list = list.filter(t => t.destination === dest);
    if (q)
      list = list.filter(t =>
        t.name.toLowerCase().includes(q.toLowerCase().trim()) ||
        t.id.includes(q.trim()) ||
        t.source.toLowerCase().includes(q.toLowerCase().trim()) ||
        t.destination.toLowerCase().includes(q.toLowerCase().trim())
      );

    return list;
  }, [source, dest, q]);

  const handleSearchSubmit = () => {
    if (!source || !dest || !date) {
      showToast("Select Source, Destination & Date to search.");
      return;
    }
  };

  return (
    <div className={`${embedded ? "" : "max-w-6xl mx-auto px-4 py-6"}`}>
      <Toast show={toast.show} msg={toast.msg} type="error" />

      <div className="rounded-2xl border p-5 bg-white">
        {!embedded && (
          <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Search className="w-4 h-4"/> Search Trains
          </h2>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">

          <Select label="Source" value={source} setValue={setSource} options={STATIONS} />
          <Select label="Destination" value={dest} setValue={setDest} options={STATIONS} />

          <div>
            <label className="text-xs text-slate-500">Journey Date</label>
            <div className="border rounded-xl px-3 py-2 flex items-center gap-2">
              <Calendar className="w-4 h-4"/>
              <input
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-transparent outline-none flex-1"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-500">Search Name/ID</label>
            <div className="border rounded-xl px-3 py-2 flex items-center gap-2">
              <Search className="w-4 h-4"/>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="bg-transparent outline-none flex-1"
                placeholder="Coalfield / 12301"
              />
            </div>
          </div>
        </div>

        {/* Validate when clicking Search button */}
        <button
          onClick={handleSearchSubmit}
          className="mt-4 w-full px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-black flex items-center justify-center gap-2"
        >
          Search
        </button>
      </div>

      <h3 className="mt-6 mb-2 font-semibold">Available Trains ({results.length})</h3>

      <div className="grid gap-3">

        {results.map(train => (
          <div key={train.id} className="rounded-2xl border p-4 bg-white flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1">
              <div className="font-semibold text-lg">{train.name} <span className="text-slate-500 font-normal">({train.id})</span></div>
              <div className="text-sm text-slate-600">{train.source} → {train.destination} · {train.depart} - {train.arrive}</div>
            </div>

            <div className="grid grid-cols-3 gap-3 w-full md:w-auto">
              {Object.entries(train.classes).map(([cls, info]) => (
                <button
                  key={cls}
                  onClick={() => {
                    if (!user) {
                      navigate(`/login?msg=login_required`);
                      return;
                    }
                    if (!source || !dest || !date) {
                      showToast("Select Source, Destination & Date first.");
                      return;
                    }
                    navigate(`/book/${train.id}/${cls}?date=${date}`);
                  }}
                  className="px-4 py-2 rounded-xl border hover:bg-slate-50"
                >
                  <div className="font-semibold">{cls}</div>
                  <div className="text-xs text-slate-600">₹{info.price} · {info.avail} left</div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
