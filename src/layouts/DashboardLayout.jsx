import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext.jsx";
import Info from "../components/ui/Info.jsx";

export default function DashboardLayout({ children }){
  const { user } = useAuth();
  const navigate = useNavigate();
  useEffect(()=>{ if(!user) navigate("/login"); }, [user]);
  if(!user) return null;
  return (
    <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      <aside className="md:col-span-1">
        <div className="rounded-2xl border p-5 bg-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold">{user.name?.charAt(0) || "U"}</div>
            <div>
              <div className="font-semibold">{user.name}</div>
              <div className="text-xs text-slate-600">{user.email}</div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <Info label="Phone" value={user.phone} />
            <Info label="Gender" value={user.gender} />
            <Info label="Age" value={user.age} />
            <Info label="User ID" value={user.id?.slice(0,8)} />
          </div>
        </div>
      </aside>
      <main className="md:col-span-2">{children}</main>
    </div>
  );
}
