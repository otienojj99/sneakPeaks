import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import toast from "react-hot-toast";
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiKey,
} from "react-icons/fi";

const ADMIN_PREFIX = import.meta.env.VITE_ADMIN_PREFIX_PATH;

export default function AdminLogin() {
  const navigate = useNavigate();
  const { adminLogin } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Email and password are required.");
      return;
    }
    setIsSubmitting(true);
    try {
      await adminLogin(email, password);
      toast.success("Welcome back.");
      navigate("/dashboard");
    } catch (err: any) {
      // Handled by axios interceptor; toast already shown by hook
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePasskeyLogin = async () => {
    try {
      const { startAuthentication } = await import("@simplewebauthn/browser");

      // 1. Get challenge from backend
      const optionsRes = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}${ADMIN_PREFIX}/passkeys/authentication/options`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ email }),
        },
      );
      const options = await optionsRes.json();

      // 2. Prompt browser
      const assertion = await startAuthentication({ optionsJSON: options });

      // 3. Verify on server → get token
      const verifyRes = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}${ADMIN_PREFIX}/passkeys/authentication`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ email, assertion }),
        },
      );
      const data = await verifyRes.json();

      if (data.success && data.data?.token) {
        localStorage.setItem("token", data.data.token);
        localStorage.setItem("user", JSON.stringify(data.data.user));
        navigate("/dashboard");
      } else {
        toast.error("Passkey login failed.");
      }
    } catch (err: any) {
      if (err?.name === "NotAllowedError") return; // user cancelled
      toast.error("Passkey login failed.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-[420px]">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center mx-auto border border-white/20">
            <span className="text-white font-bold text-lg">SP</span>
          </div>
          <h2 className="text-white font-bold text-xl mt-3">
            SneakPeaks Admin
          </h2>
        </div>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Admin sign in
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Authorized personnel only.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Email
            </label>
            <div className="relative">
              <FiMail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                size={18}
              />
              <input
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/40"
                placeholder="admin@sneakpeaks.com"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Password
            </label>
            <div className="relative">
              <FiLock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                size={18}
              />
              <input
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isSubmitting}
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl pl-11 pr-12 py-3.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/40"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3.5 rounded-xl text-sm font-semibold transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                Sign in
                <FiArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-700/50" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-slate-900 px-4 text-xs text-slate-500 uppercase tracking-wider">
              Or
            </span>
          </div>
        </div>

        {/* Passkey */}
        <button
          type="button"
          onClick={handlePasskeyLogin}
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 bg-slate-800/50 border border-slate-700/50 rounded-xl py-3.5 text-sm font-semibold text-slate-200 hover:bg-slate-700/50 hover:border-slate-600/50 transition-all disabled:opacity-50"
        >
          <FiKey size={16} />
          Sign in with Passkey
        </button>

        {/* No register link — admins are created by super admins */}
        <p className="text-center text-slate-600 text-xs mt-8">
          Access restricted. Contact your administrator if you've lost access.
        </p>
      </div>
    </div>
  );
}
