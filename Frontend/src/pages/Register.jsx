import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Register() {
  const nav = useNavigate();
  const { register, loading } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const submit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      return alert("Passwords do not match");
    }

    try {
      await register(form.name, form.email, form.password);
      alert("Registration Success ✅");
      nav("/login");
    } catch (error) {
      alert(
        error.response?.data?.msg ||
        error.response?.data?.error ||
        "Registration Failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-slate-950">
      <form onSubmit={submit} className="card max-w-md w-full space-y-5">
        <h2 className="text-4xl font-bold text-center text-amber-400">
          Register 📝
        </h2>

        <input
          className="input"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          required
        />

        <input
          type="email"
          className="input"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          required
        />

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            className="input w-full pr-16"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            required
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-2 text-sm text-amber-400"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <div className="relative">
          <input
            type={showConfirm ? "text" : "password"}
            className="input w-full pr-16"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({
                ...form,
                confirmPassword: e.target.value,
              })
            }
            required
          />

          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
            className="absolute right-3 top-2 text-sm text-amber-400"
          >
            {showConfirm ? "Hide" : "Show"}
          </button>
        </div>

        <button className="btn-gold w-full" disabled={loading}>
          {loading ? "Please wait..." : "Create Account"}
        </button>

        <p className="text-center text-sm text-slate-300">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-amber-400 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}