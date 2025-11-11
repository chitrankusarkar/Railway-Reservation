import React from "react";
export default function Input({ label, value, onChange, type="text" }){
  return (
    <div>
      <label className="text-xs text-slate-500">{label}</label>
      <input type={type} value={value} onChange={(e)=>onChange(e.target.value)} className="mt-1 w-full border rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-slate-300" />
    </div>
  );
}
