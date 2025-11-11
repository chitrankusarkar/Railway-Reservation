import React from "react";
export default function Select({ label, value, setValue, options, icon }){
  return (
    <div>
      <label className="text-xs text-slate-500">{label}</label>
      <div className="mt-1 flex items-center gap-2 border rounded-xl px-3 py-2">
        {icon}
        <select value={value} onChange={(e)=>setValue(e.target.value)} className="bg-transparent outline-none flex-1">
          <option value="">Select</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
    </div>
  );
}
