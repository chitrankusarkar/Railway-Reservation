import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/ui/Input.jsx";
import Select from "../../components/ui/Select.jsx";
import Toast from "../../components/ui/Toast.jsx";
import { useAuth } from "./AuthContext.jsx";
import { UserRound } from "lucide-react";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    gender: "",
    age: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, msg: "", type: "" });

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const showToast = (msg, type = "success") => {
    setToast({ show: true, msg, type });
    setTimeout(() => setToast({ show: false, msg: "", type: "" }), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      register({
        name: `${form.firstName} ${form.lastName}`.trim(),
        email: form.email,
        phone: form.phone,
        gender: form.gender,
        age: Number(form.age),
        password: form.password
      });
      showToast("Account Created ✅");
      setTimeout(() => navigate("/my-bookings"), 800);
    } catch (e) {
      showToast(e.message || "Signup Failed", "error");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-[70vh] flex items-center">

      {/* Toast */}
    <Toast show={toast.show} msg={toast.msg} type={toast.type} />


      <div className="max-w-md mx-auto w-full px-4">
        <div className="rounded-2xl border p-6 bg-white">
          <div className="flex items-center gap-2 font-semibold text-lg mb-4"><UserRound className="w-5 h-5" />Create account</div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Input label="First Name" value={form.firstName} onChange={(v) => set("firstName", v)} />
            <Input label="Last Name" value={form.lastName} onChange={(v) => set("lastName", v)} />
            <Input label="Email" type="email" value={form.email} onChange={(v) => set("email", v)} />
            <Input label="Phone" value={form.phone} onChange={(v) => set("phone", v)} />
            <Select label="Gender" value={form.gender} setValue={(v) => set("gender", v)} options={["Male", "Female", "Other"]} />
            <Input label="Age" type="number" value={form.age} onChange={(v) => set("age", v)} />
            <Input label="Password" type="password" value={form.password} onChange={(v) => set("password", v)} />

            <button
              disabled={loading}
              className="md:col-span-2 w-full px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-black disabled:opacity-60"
            >
              {loading ? "Creating account..." : "Sign up"}
            </button>
          </form>

          <p className="text-sm text-slate-600 mt-3">
            Already have an account? <Link to="/login" className="underline">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
