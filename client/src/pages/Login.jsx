import React from "react";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login({
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
  handleLoginSubmit,
  errors,
  onGuestLogin,
}) {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleGuestLogin = () => {
    if (onGuestLogin) {
      onGuestLogin();
    } else {
      navigate("/");
    }
  };

  
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-950 via-orange-900 to-amber-950 overflow-hidden">
      {/* Visual background elements */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-600/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <span className="text-orange-400 font-extrabold tracking-widest text-xs uppercase bg-orange-950/80 border border-orange-900 px-3 py-1 rounded-full">
            Unified Citizen Login
          </span>
          <h2 className="text-3xl font-black text-white mt-4">Welcome back to AmraSetu</h2>
          <p className="text-orange-100/70 text-sm mt-2">
            Access your profile to check eligibility, submit forms, or saved schemes.
          </p>
        </div>

        {/* Glassmorphic Login Card */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl text-white">
          {errors.general && (
            <div className="bg-rose-500/20 border border-rose-500/50 rounded-xl p-3.5 mb-5 text-sm font-bold text-rose-200 flex items-center space-x-2">
              <span>⚠</span>
              <span>{errors.general}</span>
            </div>
          )}
          <form onSubmit={handleLoginSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label
                htmlFor="loginEmail"
                className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-2"
              >
                Email Address
              </label>
              <input
                type="text"
                id="loginEmail"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="e.g. citizen@gmail.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 transition-all text-white placeholder-white/30"
              />
              {errors.loginEmail && (
                <p className="text-red-400 text-xs font-semibold mt-1.5 flex items-center">
                  <span className="mr-1">⚠</span> {errors.loginEmail}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="loginPassword"
                className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-2"
              >
                Account Password
              </label>
              <input
                type="password"
                id="loginPassword"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 transition-all text-white placeholder-white/30"
              />
              {errors.loginPassword && (
                <p className="text-red-400 text-xs font-semibold mt-1.5 flex items-center">
                  <span className="mr-1">⚠</span> {errors.loginPassword}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black py-3.5 rounded-xl transition duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-500 hover:-translate-y-0.5 transform cursor-pointer text-center"
            >
              Authenticate Account
            </button>
          </form>
          <button 
            type="button" 
            onClick={handleGuestLogin} 
            className="w-full mt-2 py-2 text-center text-xs font-bold text-orange-200 hover:text-white transition duration-205 cursor-pointer"
          >
            Continue as Guest
          </button>

          {/* Switch to Register */}
          <div className="border-t border-white/10 mt-6 pt-6 text-center text-sm">
            <span className="text-white/60">New to the unified platform?</span>{" "}
            <Link
              to="/register"
              className="text-orange-400 hover:text-orange-350 font-bold hover:underline cursor-pointer"
            >
              Register Profile
            </Link>
          </div>

          {/* Help tip */}
          <div className="bg-orange-950/40 border border-orange-900/50 rounded-xl p-3 mt-6 text-xs text-orange-200/80 leading-relaxed text-center">
            💡 <strong>Tip:</strong> Try logging in with keyword emails (e.g. <code>farmer@gmail.com</code> or{" "}
            <code>student@gmail.com</code>) to test different personalized dashboards!
          </div>
        </div>
      </div>
    </section>
  );
}

export default Login;
