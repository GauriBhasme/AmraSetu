import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

function ConnectBusiness({ loggedInUser, setLoggedInUser }) {
  const navigate = useNavigate();
  const { theme } = useApp();
  const [step, setStep] = useState(1);

  if (!loggedInUser || loggedInUser.isGuest) {
    return (
      <section className="bg-neutral-950 text-white min-h-screen py-16 flex items-center justify-center transition-colors duration-300">
        <div className="max-w-md w-full bg-neutral-900 border border-neutral-800 rounded-3xl p-8 shadow-2xl text-center">
          <div className="bg-orange-50/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 text-orange-500">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0v3m0-3h3m-3 0H9m12-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-black text-white mb-2">Access Denied</h2>
          <p className="text-sm text-neutral-400 mb-6 leading-relaxed">
            Guest accounts are not allowed to connect businesses. Please sign up or log in to register an organization.
          </p>
          <div className="space-y-3">
            <button
              onClick={() => navigate("/login")}
              className="block w-full bg-orange-500 hover:bg-orange-600 text-black font-extrabold py-3 rounded-xl transition duration-200 shadow-md cursor-pointer text-center border-0"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate("/")}
              className="block w-full bg-neutral-800 hover:bg-neutral-750 text-neutral-250 font-bold py-3 rounded-xl transition duration-200 cursor-pointer text-center border-0"
            >
              Browse as Guest
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Form State
  const [formData, setFormData] = useState({
    orgName: "",
    category: "Heritage Preservation",
    description: "",
    email: "",
    contact: "",
    address: "",
    pinCode: "",
    gstin: "",
    pan: "",
    timings: "09:00 AM - 06:00 PM",
    website: "",
    agreed: false
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateStep = () => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.orgName.trim()) newErrors.orgName = "Organization Name is required";
      if (!formData.email.trim()) {
        newErrors.email = "Official Email is required";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Enter a valid email address";
      }
      if (!formData.contact.trim()) {
        newErrors.contact = "Contact Number is required";
      } else if (!/^[6-9]\d{9}$/.test(formData.contact.replace(/[^0-9]/g, ""))) {
        newErrors.contact = "Enter a valid 10-digit mobile number";
      }
      if (!formData.address.trim()) newErrors.address = "Headquarters Address is required";
      if (!formData.pinCode.trim()) {
        newErrors.pinCode = "Pin Code is required";
      } else if (!/^\d{6}$/.test(formData.pinCode)) {
        newErrors.pinCode = "Enter a valid 6-digit Pin Code";
      }
    } else if (step === 2) {
      if (!formData.gstin.trim()) {
        newErrors.gstin = "GSTIN is required for business validation";
      } else if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(formData.gstin.toUpperCase())) {
        newErrors.gstin = "Enter a valid Indian GSTIN format";
      }
      if (!formData.pan.trim()) {
        newErrors.pan = "PAN card number is required";
      } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.pan.toUpperCase())) {
        newErrors.pan = "Enter a valid PAN format (e.g. ABCDE1234F)";
      }
    } else if (step === 3) {
      if (!formData.timings.trim()) newErrors.timings = "Operating timings are required";
    } else if (step === 4) {
      if (!formData.agreed) {
        newErrors.agreed = "You must accept the terms of accuracy to proceed";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    } else {
      navigate("/profile");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    setErrors({});
    const token = localStorage.getItem("amrasetu_token");
    const API_URL = import.meta.env.VITE_API_URL || "/api";

    try {
      const response = await fetch(`${API_URL}/businesses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          name: formData.orgName,
          category: formData.category,
          description: formData.description,
          email: formData.email,
          contact: formData.contact,
          address: formData.address,
          pincode: formData.pinCode,
          gstin: formData.gstin.toUpperCase(),
          pan: formData.pan.toUpperCase(),
          timings: formData.timings,
          website: formData.website || `https://${formData.orgName.toLowerCase().replace(/[^a-z0-9]/g, "")}.amravati.org`,
          trust_score: 98,
          is_verified: true
        })
      });

      const bizData = await response.json();

      if (!response.ok) {
        setErrors({ general: bizData.message || "Failed to connect business. Please try again." });
        return;
      }

      const profileResponse = await fetch(`${API_URL}/auth/me`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const profileData = await profileResponse.json();

      if (profileResponse.ok && profileData.user) {
        setLoggedInUser(profileData.user);
        localStorage.setItem("amrasetu_user", JSON.stringify(profileData.user));
        navigate("/profile", { state: { businessConnectedSuccess: true } });
      } else {
        setErrors({ general: "Failed to update profile session." });
      }
    } catch (err) {
      console.error("Connect business error:", err);
      setErrors({ general: "Unable to connect to server. Please check your connection." });
    }
  };

  return (
    <section className="bg-neutral-950 text-white min-h-screen font-sans flex flex-col justify-between selection:bg-orange-500 selection:text-white">
      
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-neutral-900 bg-neutral-950">
        <button
          onClick={handleBack}
          className="flex items-center space-x-2 text-neutral-400 hover:text-white transition-colors cursor-pointer border-0"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="font-extrabold text-sm tracking-tight text-neutral-100">AmraSetu</span>
        </button>
        <button
          className="text-neutral-400 hover:text-white transition-colors p-1 rounded-full cursor-pointer border-0"
          title="Help desk"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
      </header>

      {/* Main Connection Form Form */}
      <main className="max-w-xl w-full mx-auto px-4 py-8 flex-grow flex flex-col justify-start">
        
        {/* Multi-step progress tracker */}
        <div className="flex items-center justify-between w-full mb-10 px-4">
          {[
            { id: 1, label: "Basic" },
            { id: 2, label: "Docs" },
            { id: 3, label: "Loc" },
            { id: 4, label: "Verify" }
          ].map((s, index) => (
            <React.Fragment key={s.id}>
              <div className="flex flex-col items-center relative z-10">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-all duration-300 ${
                    step >= s.id
                      ? "bg-orange-500 text-white shadow-md shadow-orange-500/30"
                      : "bg-neutral-850 text-neutral-500 border border-neutral-800"
                  }`}
                >
                  {s.id}
                </div>
                <span className={`text-[10px] font-bold mt-1.5 uppercase tracking-wider ${step >= s.id ? "text-orange-400" : "text-neutral-500"}`}>
                  {s.label}
                </span>
              </div>
              {index < 3 && (
                <div className="flex-grow h-0.5 mx-2 bg-neutral-900 relative">
                  <div
                    className="absolute top-0 left-0 h-full bg-orange-500 transition-all duration-300"
                    style={{ width: step > s.id ? "100%" : "0%" }}
                  ></div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Dynamic Forms steps */}
        <div className="space-y-6 flex-grow animate-fadeIn">
          {errors.general && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/30 text-rose-450 rounded-xl text-xs font-bold">
              {errors.general}
            </div>
          )}
          
          {/* STEP 1: Basic details */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Organization Identity</h2>
                <p className="text-sm text-neutral-400">Provide the foundational details for your registration with AmraSetu.</p>
              </div>

              <div className="space-y-4">
                {/* Organization Name */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">Organization Name</label>
                  <input
                    type="text"
                    name="orgName"
                    value={formData.orgName}
                    onChange={handleInputChange}
                    placeholder="e.g. Amravati Heritage Foundation"
                    className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 font-semibold transition-colors"
                  />
                  {errors.orgName && <p className="text-xs text-rose-500 font-bold">{errors.orgName}</p>}
                </div>

                {/* Category Dropdown */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-neutral-100 font-semibold transition-colors appearance-none cursor-pointer"
                  >
                    <option value="Heritage Preservation">Heritage Preservation</option>
                    <option value="Hospitality & Culinary">Hospitality & Culinary</option>
                    <option value="Healthcare & Support">Healthcare & Support</option>
                    <option value="Education & NGO">Education & NGO</option>
                    <option value="Local Business / Service">Local Business / Service</option>
                  </select>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">Description</label>
                  <textarea
                    name="description"
                    rows={4}
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Briefly describe your organization's mission..."
                    className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 font-semibold transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Email and Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">Official Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="contact@org.com"
                      className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 font-semibold transition-colors"
                    />
                    {errors.email && <p className="text-xs text-rose-500 font-bold">{errors.email}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">Contact Number</label>
                    <input
                      type="text"
                      name="contact"
                      value={formData.contact}
                      onChange={handleInputChange}
                      placeholder="+91 00000 00000"
                      className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 font-semibold transition-colors"
                    />
                    {errors.contact && <p className="text-xs text-rose-500 font-bold">{errors.contact}</p>}
                  </div>
                </div>

                {/* Address */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">Headquarters Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Street name, landmark..."
                    className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 font-semibold transition-colors"
                  />
                  {errors.address && <p className="text-xs text-rose-500 font-bold">{errors.address}</p>}
                </div>

                {/* Pin Code */}
                <div className="space-y-2 max-w-[200px]">
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">Pin Code</label>
                  <input
                    type="text"
                    name="pinCode"
                    value={formData.pinCode}
                    onChange={handleInputChange}
                    placeholder="Pin Code"
                    maxLength={6}
                    className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 font-semibold transition-colors"
                  />
                  {errors.pinCode && <p className="text-xs text-rose-500 font-bold">{errors.pinCode}</p>}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Docs upload */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Organization Verification</h2>
                <p className="text-sm text-neutral-400">Validate your organization legitimacy by providing registration numbers.</p>
              </div>

              <div className="space-y-4">
                {/* GSTIN Number */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">GSTIN Number</label>
                  <input
                    type="text"
                    name="gstin"
                    value={formData.gstin}
                    onChange={handleInputChange}
                    placeholder="e.g. 27AAAAA1111A1Z1"
                    maxLength={15}
                    className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 font-semibold transition-colors uppercase"
                  />
                  {errors.gstin && <p className="text-xs text-rose-500 font-bold">{errors.gstin}</p>}
                </div>

                {/* PAN Number */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">Business PAN Card</label>
                  <input
                    type="text"
                    name="pan"
                    value={formData.pan}
                    onChange={handleInputChange}
                    placeholder="e.g. ABCDE1234F"
                    maxLength={10}
                    className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 font-semibold transition-colors uppercase"
                  />
                  {errors.pan && <p className="text-xs text-rose-500 font-bold">{errors.pan}</p>}
                </div>

                {/* Certificate Upload Field */}
                <div className="space-y-2 pt-2">
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">Upload Registration Certificate</label>
                  <div className="border border-dashed border-neutral-800 hover:border-orange-500/50 bg-neutral-900/30 rounded-2xl p-6 text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-2">
                    <svg className="w-8 h-8 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <div>
                      <span className="text-xs font-bold text-orange-500 hover:underline">Click to browse file</span>
                      <span className="text-xs text-neutral-500 block mt-1">PDF, JPG, PNG up to 5MB</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-neutral-600 block">Certificate will undergo district registry verification (takes 24-48 hours, mock auto-approved instantly).</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Loc details */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Location & Timings</h2>
                <p className="text-sm text-neutral-400">Indicate operational details to display correctly in the local citizen directory.</p>
              </div>

              <div className="space-y-4">
                {/* Timings */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">Operating Timings</label>
                  <input
                    type="text"
                    name="timings"
                    value={formData.timings}
                    onChange={handleInputChange}
                    placeholder="e.g. 09:00 AM - 06:00 PM (Closed Sundays)"
                    className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 font-semibold transition-colors"
                  />
                  {errors.timings && <p className="text-xs text-rose-500 font-bold">{errors.timings}</p>}
                </div>

                {/* Website */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">Website URL (Optional)</label>
                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    placeholder="https://myorganisation.org"
                    className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 font-semibold transition-colors"
                  />
                </div>

                {/* Maps placeholder integration */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">Map Marker Pinpoint</label>
                  <div className="bg-neutral-900 border border-neutral-850 rounded-2xl p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">📍</span>
                      <div>
                        <span className="text-xs font-black text-neutral-200 block">Amravati Central Coordinates</span>
                        <span className="text-[10px] text-neutral-500 block">Latitude: 20.9374 | Longitude: 77.7796</span>
                      </div>
                    </div>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-2.5 py-0.5 rounded-full font-bold">Auto Set</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Review and Verify */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Review & Validation</h2>
                <p className="text-sm text-neutral-400">Check if all provided parameters are correct before connecting.</p>
              </div>

              <div className="bg-neutral-900/60 border border-neutral-850 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-800/80">
                  <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider">Business Identity</span>
                  <span className="text-xs text-orange-500 font-extrabold">{formData.category}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-neutral-500 block">Name:</span>
                    <span className="text-neutral-200 font-bold text-sm block mt-0.5">{formData.orgName}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block">GSTIN:</span>
                    <span className="text-neutral-200 font-bold text-sm block mt-0.5 uppercase">{formData.gstin}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block">PAN:</span>
                    <span className="text-neutral-200 font-bold text-sm block mt-0.5 uppercase">{formData.pan}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block">Timings:</span>
                    <span className="text-neutral-200 font-bold text-sm block mt-0.5">{formData.timings}</span>
                  </div>
                  <div className="col-span-full">
                    <span className="text-neutral-500 block">HQ Address:</span>
                    <span className="text-neutral-200 font-bold block mt-0.5">{formData.address}, Pin: {formData.pinCode}</span>
                  </div>
                </div>
              </div>

              {/* Agreement checkbox */}
              <div className="space-y-2">
                <label className="flex items-start space-x-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    name="agreed"
                    checked={formData.agreed}
                    onChange={handleInputChange}
                    className="mt-1 h-4.5 w-4.5 text-orange-600 bg-neutral-900 border-neutral-800 rounded focus:ring-orange-500 cursor-pointer"
                  />
                  <span className="text-xs text-neutral-400 leading-tight">
                    I verify that all information, documents, and corporate records supplied are authentic and legally correct.
                  </span>
                </label>
                {errors.agreed && <p className="text-xs text-rose-500 font-bold">{errors.agreed}</p>}
              </div>
            </div>
          )}

        </div>

      </main>

      {/* Footer / Orange Next Step Button */}
      <footer className="w-full p-4 bg-neutral-950 border-t border-neutral-900">
        {step < 4 ? (
          <button
            onClick={handleNext}
            className="w-full py-4.5 bg-orange-500 hover:bg-orange-600 text-black font-extrabold text-sm rounded-2xl shadow-lg transition-colors cursor-pointer text-center border-0 flex items-center justify-center space-x-2"
          >
            <span>Next Step</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="w-full py-4.5 bg-orange-500 hover:bg-orange-600 text-black font-extrabold text-sm rounded-2xl shadow-lg transition-colors cursor-pointer text-center border-0 flex items-center justify-center space-x-2"
          >
            <span>Connect Business & Authenticate</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </button>
        )}
      </footer>

    </section>
  );
}

export default ConnectBusiness;
