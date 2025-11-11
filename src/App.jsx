import React from "react";
import { Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Landing from "./features/search/Landing.jsx";
import Login from "./features/auth/Login.jsx";
import Register from "./features/auth/Register.jsx";
import SearchPage from "./features/search/SearchPage.jsx";
import BookPage from "./features/bookings/BookPage.jsx";
import MyBookings from "./features/bookings/MyBookings.jsx";
import { AuthProvider } from "./features/auth/AuthContext.jsx";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <div className="min-h-screen">
          <Navbar />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/book/:trainId/:cls" element={<BookPage />} />
            <Route path="/my-bookings" element={<MyBookings />} />
          </Routes>
          <Footer />
        </div>
      </AuthProvider>
    </MotionConfig>
  );
}
