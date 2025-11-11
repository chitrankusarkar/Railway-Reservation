import React from "react";
import { motion } from "framer-motion";

function TrainCar(){
  return (
    <div className="flex items-center">
      <div className="w-28 h-12 bg-slate-700 rounded-md shadow-md border border-slate-600 relative">
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-2 bg-slate-800 rounded-sm" />
        <div className="absolute bottom-[-10px] left-4 w-4 h-4 rounded-full bg-slate-900" />
        <div className="absolute bottom-[-10px] right-4 w-4 h-4 rounded-full bg-slate-900" />
      </div>
      <div className="w-6 h-1 bg-slate-600" />
    </div>
  );
}

export default function TrainAnimationBG(){
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="pointer-events-none select-none w-[160%] h-full opacity-20">
        <motion.div
          initial={{ x: "-20%" }}
          animate={{ x: "-80%" }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          className="absolute bottom-10 flex items-center gap-8"
        >
          {Array.from({length: 12}).map((_,i)=><TrainCar key={i}/>)}
        </motion.div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white" />
    </div>
  );
}
