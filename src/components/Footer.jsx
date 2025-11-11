import React from "react";
import { Train } from "lucide-react";
export default function Footer(){
  return (
    <footer className="mt-10 border-t">
      <div className="max-w-6xl mx-auto px-4 py-6 text-xs text-slate-500 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Train className="w-4 h-4"/> RailReserve · Made by Chitranku & Soumita
        </div>
      </div>
    </footer>
  );
}
