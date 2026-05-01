import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const nav = useNavigate();
  const { login, loading } = useAuth();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const submit = async (e) => {
    e.preventDefault();

    try {
      await login(form.email, form.password);
      nav("/orders");
    } catch (error) {
      alert(
        error.response?.data?.msg ||
        error.response?.data?.error ||
        "Login Failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-slate-950">
      <form onSubmit={submit} className="card max-w-md w-full space-y-5">
        <h2 className="text-4xl font-bold text-center text-amber-400">
          Login 🔐
        </h2>

        <input
          type="email"
          className="input"
          placeholder="Enter Email"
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
            placeholder="Enter Password"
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

        <button className="btn-primary w-full" disabled={loading}>
          {loading ? "Please wait..." : "Login"}
        </button>

        <p className="text-center text-sm">
          <Link to="/forgot-password" className="text-blue-400">
            Forgot Password?
          </Link>
        </p>

        <p className="text-center text-slate-300 text-sm">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-amber-400 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}