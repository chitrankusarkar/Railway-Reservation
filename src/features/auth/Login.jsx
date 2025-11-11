import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Input from "../../components/ui/Input.jsx";
import { useAuth } from "./AuthContext.jsx";
import Toast from "../../components/ui/Toast.jsx";
import { UserRound } from "lucide-react";

export default function Login(){
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const msg = new URLSearchParams(location.search).get("msg");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show:false, msg:"", type:"" });

  const showToast = (msg, type="success") => {
    setToast({ show:true, msg, type });
    setTimeout(()=> setToast({ show:false, msg:"", type:"" }), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    if (!email || !password) {
      showToast("Enter email & password", "error");
      setLoading(false);
      return;
    }

    try {
      login(email.trim(), password.trim());
      showToast("Welcome back ✅");
      setTimeout(() => navigate("/my-bookings"), 700);
    } catch (err) {
      showToast(err.message, "error");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-[70vh] flex items-center">
      <Toast show={toast.show} msg={toast.msg} type={toast.type} />

      <div className="max-w-md mx-auto w-full px-4">
        <div className="rounded-2xl border p-6 bg-white">

          <div className="flex items-center gap-2 font-semibold text-lg mb-4">
            <UserRound className="w-5 h-5"/>Login
          </div>

          {msg === "login_required" && (
            <p className="text-sm text-red-600 mb-2">You must login to book tickets.</p>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <Input label="Email" type="email" value={email} onChange={setEmail} />
            <Input label="Password" type="password" value={password} onChange={setPassword} />

            <button disabled={loading} className="btn-primary flex items-center justify-center gap-2">
              {loading && <span className="spinner"></span>}
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="text-sm text-slate-600 mt-3">
            Don't have an account? <Link to="/register" className="underline">Sign up</Link>
          </p>

        </div>
      </div>
    </div>
  );
}
