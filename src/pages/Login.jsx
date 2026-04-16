import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/api";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      setLoading(true);
      const res = await loginUser(form);

      if (res.user) {
        localStorage.setItem("user_id", res.user.user_id);
        navigate("/dashboard");
      } else {
        alert(res.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-white/10 bg-zinc-900/60 backdrop-blur p-8 shadow-2xl shadow-black/40">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold tracking-tight">Welcome back</h2>
            <p className="mt-1 text-sm text-zinc-400">
              Sign in to continue to your dashboard.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-200">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-zinc-950/40 px-4 py-3 text-zinc-100 placeholder:text-zinc-500 outline-none transition
                           focus:border-indigo-500/60 focus:ring-4 focus:ring-indigo-500/15"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-200">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-zinc-950/40 px-4 py-3 text-zinc-100 placeholder:text-zinc-500 outline-none transition
                           focus:border-indigo-500/60 focus:ring-4 focus:ring-indigo-500/15"
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleLogin();
                }}
              />
            </div>

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-medium text-white shadow-lg shadow-indigo-600/20 transition
                         hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60
                         focus:outline-none focus:ring-4 focus:ring-indigo-500/25"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>

            <div className="pt-2 text-center text-xs text-zinc-500">
              Tip: press <span className="text-zinc-300">Enter</span> to submit.
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Your App
        </div>
      </div>
    </div>
  );
}

export default Login;