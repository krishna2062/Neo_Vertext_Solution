import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { Lock, Mail, User } from "lucide-react";
import { useAdminAuth } from "./hooks/useAdminAuth";

export function AdminLoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAdminAuth();
  const [username, setUsername] = useState("neovertex");
  const [password, setPassword] = useState("neovertx2026");
  const [remember, setRemember] = useState(true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const canSubmit = useMemo(() => username.trim().length > 0 && password.trim().length > 0, [username, password]);

  React.useEffect(() => {
    if (isAuthenticated) navigate("/admin/dashboard");
  }, [isAuthenticated, navigate]);

  return (
    <div className="w-full" style={{ minHeight: "100vh", background: "#060614", color: "#f0f0ff" }}>
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-20">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)" }}>
              <Lock className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-white font-bold display text-xl">Admin CMS</div>
              <div className="text-xs" style={{ color: "#4b4b6a" }}>Protected login · NeoVertexSolution</div>
            </div>
          </div>
          <p className="text-sm" style={{ color: "#8b8ba7" }}>Enter credentials to access the enterprise CMS.</p>
        </div>

        <div className="gc rounded-2xl p-6 sm:p-8">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setError(null);
              setLoading(true);
              const res = await login(username, password, remember);
              setLoading(false);
              if (!res.ok) {
                setError(res.error);
                return;
              }
              navigate("/admin/dashboard");
            }}
            className="space-y-5"
          >
            <div>
              <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">Username</label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#4b4b6a" }} />
                <input
                  aria-label="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white"
                  style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }}
                  required
                />
              </div>
              <div className="text-[10px] mt-1" style={{ color: "#4b4b6a" }}>Use fixed credentials: <span className="text-violet-300">neovertex</span></div>
            </div>

            <div>
              <label className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1.5">Password</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#4b4b6a" }} />
                <input
                  aria-label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white"
                  style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }}
                  required
                />
              </div>
              <div className="text-[10px] mt-1" style={{ color: "#4b4b6a" }}>Use fixed credentials: <span className="text-violet-300">neovertx2026</span></div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <label className="flex items-center gap-2 text-xs cursor-pointer" style={{ color: "#c4c4d0" }}>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  aria-label="Remember login"
                />
                Remember login
              </label>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="text-xs text-violet-400 hover:text-violet-300 cursor-pointer transition-colors"
              >
                Back to site
              </button>
            </div>

            {error && (
              <div className="rounded-xl p-3" style={{ background: "rgba(239,68,68,.12)", border: "1px solid rgba(239,68,68,.25)" }}>
                <div className="text-xs font-semibold" style={{ color: "#fecaca" }}>Login failed</div>
                <div className="text-xs" style={{ color: "#fca5a5" }}>{error}</div>
              </div>
            )}

            <button
              type="submit"
              disabled={!canSubmit || loading}
              className={`w-full gbtn px-6 py-3.5 rounded-xl text-white font-semibold text-sm cursor-pointer transition-all ${!canSubmit || loading ? "opacity-60 cursor-not-allowed" : "hover:translate-y-[-1px]"}`}
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>

            <div className="text-[10px]" style={{ color: "#4b4b6a" }}>
              Session protection is enabled. Unauthorized users are redirected to this page.
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

