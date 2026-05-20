function Login({
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
  handleLoginSubmit,
  handleGuestLogin,
  errors,
  setCurrentView,
  isLoading,
}) {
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
                disabled={isLoading}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 transition-all text-white placeholder-white/30 disabled:opacity-50 disabled:cursor-not-allowed"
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
                disabled={isLoading}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 transition-all text-white placeholder-white/30 disabled:opacity-50 disabled:cursor-not-allowed"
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
              disabled={isLoading}
              className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-orange-600/50 text-white font-black py-3.5 rounded-xl transition duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-500 hover:-translate-y-0.5 transform cursor-pointer text-center disabled:cursor-not-allowed disabled:hover:shadow-md flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Authenticating...
                </>
              ) : (
                "Authenticate Account"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-white/5 text-white/60 font-semibold">OR</span>
            </div>
          </div>

          {/* Guest Login Button */}
          <button
            type="button"
            onClick={handleGuestLogin}
            disabled={isLoading}
            className="w-full bg-white/20 hover:bg-white/30 disabled:bg-white/20 border border-white/30 hover:border-white/50 text-white font-bold py-3.5 rounded-xl transition duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-400 hover:-translate-y-0.5 transform cursor-pointer text-center disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                Continue as Guest
              </>
            )}
          </button>

          {/* Switch to Register */}
          <div className="border-t border-white/10 mt-6 pt-6 text-center text-sm">
            <span className="text-white/60">New to the unified platform?</span>{" "}
            <button
              onClick={() => setCurrentView("register")}
              disabled={isLoading}
              className="text-orange-400 hover:text-orange-350 font-bold hover:underline cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Register Profile
            </button>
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
