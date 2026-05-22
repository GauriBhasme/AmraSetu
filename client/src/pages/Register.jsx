import React from "react";
import { Link } from "react-router-dom";

const getPasswordStrength = (pass) => {
  if (!pass) return "";
  if (pass.length < 6) return "Weak";
  const hasLetters = /[a-zA-Z]/.test(pass);
  const hasNumbers = /[0-9]/.test(pass);
  const hasSpecial = /[^a-zA-Z0-9]/.test(pass);
  if (pass.length >= 10 && hasLetters && hasNumbers) return "Strong";
  if (hasLetters && hasNumbers && hasSpecial) return "Strong";
  if (hasLetters && hasNumbers) return "Medium";
  return "Weak";
};

function Register({
  registerForm,
  handleRegisterChange,
  handleRegisterSubmit,
  errors,
  occupationCategories,
  indianStates,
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
          {errors.general && (
            <div className="bg-rose-500/20 border border-rose-500/50 rounded-xl p-3.5 mb-5 text-sm font-bold text-rose-200 flex items-center space-x-2">
              <span>⚠</span>
              <span>{errors.general}</span>
            </div>
          )}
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
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black py-3.5 rounded-xl transition duration-200 shadow-md hover:shadow-lg mt-6 focus:outline-none focus:ring-2 focus:ring-orange-500 hover:-translate-y-0.5 transform cursor-pointer text-center"
            >
              Establish Verified Profile
            </button>
          </form>

          {/* Switch to Login */}
          <div className="border-t border-white/10 mt-6 pt-6 text-center text-sm">
            <span className="text-white/60">Already registered?</span>{" "}
            <Link
              to="/login"
              className="text-orange-400 hover:text-orange-350 font-bold hover:underline cursor-pointer"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Register;
