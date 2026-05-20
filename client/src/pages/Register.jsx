function Register({
  registerForm,
  handleRegisterChange,
  handleRegisterSubmit,
  errors,
  setCurrentView,
  occupationCategories,
  indianStates,
  getPasswordStrength,
  isLoading,
}) {
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-950 via-orange-900 to-amber-950 overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="max-w-2xl w-full relative z-10">
        <div className="text-center mb-8">
          <span className="text-orange-400 font-extrabold tracking-widest text-xs uppercase bg-orange-950/80 border border-orange-900 px-3 py-1 rounded-full">
            Create Unified Profile
          </span>
          <h2 className="text-3xl font-black text-white mt-4">Join AmraSetu Welfare Portal</h2>
          <p className="text-orange-100/70 text-sm mt-2">
            One profile maps you to central, state, and specialized beneficiary programs.
          </p>
        </div>

        {/* Glassmorphic Register Card */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl text-white">
          <form onSubmit={handleRegisterSubmit} className="space-y-5">
            {/* Two-Column Grid */}
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="regName"
                  className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-1.5"
                >
                  Full Name (as in Aadhaar)
                </label>
                <input
                  type="text"
                  id="regName"
                  name="name"
                  value={registerForm.name}
                  onChange={handleRegisterChange}
                  placeholder="e.g. Ramesh Kumar"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 text-white"
                />
                {errors.name && <p className="text-red-400 text-xs font-semibold mt-1">⚠ {errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="regEmail"
                  className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="regEmail"
                  name="email"
                  value={registerForm.email}
                  onChange={handleRegisterChange}
                  placeholder="e.g. ramesh@gmail.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 text-white"
                />
                {errors.email && <p className="text-red-400 text-xs font-semibold mt-1">⚠ {errors.email}</p>}
              </div>

              {/* Mobile Number */}
              <div>
                <label
                  htmlFor="regMobile"
                  className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-1.5"
                >
                  Mobile Number (linked to Aadhaar)
                </label>
                <input
                  type="text"
                  id="regMobile"
                  name="mobile"
                  value={registerForm.mobile}
                  onChange={handleRegisterChange}
                  placeholder="e.g. 9876543210"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 text-white"
                />
                {errors.mobile && <p className="text-red-400 text-xs font-semibold mt-1">⚠ {errors.mobile}</p>}
              </div>

              {/* Occupation / User Category */}
              <div>
                <label
                  htmlFor="regCategory"
                  className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-1.5"
                >
                  Occupation / User Category
                </label>
                <select
                  id="regCategory"
                  name="category"
                  value={registerForm.category}
                  onChange={handleRegisterChange}
                  className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/20 text-white"
                >
                  {occupationCategories.map((opt) => (
                    <option key={opt.value} value={opt.value} className="text-gray-900">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Indian State */}
              <div>
                <label
                  htmlFor="regState"
                  className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-1.5"
                >
                  Residential State
                </label>
                <select
                  id="regState"
                  name="state"
                  value={registerForm.state}
                  onChange={handleRegisterChange}
                  className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/20 text-white"
                >
                  <option value="" className="text-gray-900">
                    Select State
                  </option>
                  {indianStates.map((st) => (
                    <option key={st} value={st} className="text-gray-900">
                      {st}
                    </option>
                  ))}
                </select>
                {errors.state && <p className="text-red-400 text-xs font-semibold mt-1">⚠ {errors.state}</p>}
              </div>

              {/* Age */}
              <div>
                <label
                  htmlFor="regAge"
                  className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-1.5"
                >
                  Age (Years)
                </label>
                <input
                  type="text"
                  id="regAge"
                  name="age"
                  value={registerForm.age}
                  onChange={handleRegisterChange}
                  placeholder="e.g. 24"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 text-white"
                />
                {errors.age && <p className="text-red-400 text-xs font-semibold mt-1">⚠ {errors.age}</p>}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="regPass"
                  className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-1.5"
                >
                  Choose Password
                </label>
                <input
                  type="password"
                  id="regPass"
                  name="password"
                  value={registerForm.password}
                  onChange={handleRegisterChange}
                  placeholder="Min 6 characters"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 text-white"
                />
                {registerForm.password && (
                  <div className="flex items-center justify-between mt-1 text-[10px] font-bold">
                    <span>Strength:</span>
                    <span
                      className={`${
                        getPasswordStrength(registerForm.password) === "Strong"
                          ? "text-emerald-400"
                          : getPasswordStrength(registerForm.password) === "Medium"
                          ? "text-yellow-400"
                          : "text-rose-400"
                      }`}
                    >
                      {getPasswordStrength(registerForm.password)}
                    </span>
                  </div>
                )}
                {errors.password && <p className="text-red-400 text-xs font-semibold mt-1">⚠ {errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="regConfirm"
                  className="block text-xs font-bold uppercase tracking-wider text-orange-200 mb-1.5"
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="regConfirm"
                  name="confirmPassword"
                  value={registerForm.confirmPassword}
                  onChange={handleRegisterChange}
                  placeholder="Retype password"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/15 text-white"
                />
                {errors.confirmPassword && (
                  <p className="text-red-400 text-xs font-semibold mt-1">⚠ {errors.confirmPassword}</p>
                )}
              </div>
            </div>

            {/* Register submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-orange-600/50 text-white font-black py-3.5 rounded-xl transition duration-200 shadow-md hover:shadow-lg mt-6 focus:outline-none focus:ring-2 focus:ring-orange-500 hover:-translate-y-0.5 transform cursor-pointer text-center disabled:cursor-not-allowed disabled:hover:shadow-md flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating Profile...
                </>
              ) : (
                "Establish Verified Profile"
              )}
            </button>
          </form>

          {/* Switch to Login */}
          <div className="border-t border-white/10 mt-6 pt-6 text-center text-sm">
            <span className="text-white/60">Already registered?</span>{" "}
            <button
              onClick={() => setCurrentView("login")}
              disabled={isLoading}
              className="text-orange-400 hover:text-orange-350 font-bold hover:underline cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Register;
