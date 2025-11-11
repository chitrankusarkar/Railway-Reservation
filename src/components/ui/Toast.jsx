import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Toast({ show, msg, type }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className={`fixed top-6 left-1/2 -translate-x-1/2 z-[9999]
            px-5 py-2.5 rounded-xl shadow-xl backdrop-blur-md 
            text-sm font-medium text-white
            ${type === "error" ? "bg-red-600/90" : "bg-green-600/90"}`}
        >
          {msg}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
